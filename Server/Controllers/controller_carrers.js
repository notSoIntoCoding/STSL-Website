import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import crypto from "crypto";
import path from "path";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

console.log("Supabase URL:", JSON.stringify(supabaseUrl));
console.log("Supabase key exists:", Boolean(supabaseKey));

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

// if (!supabaseUrl.startsWith("https://")) {
//   throw new Error("SUPABASE_URL must be a valid HTTPS URL");
// }

const supabase = createClient(supabaseUrl, supabaseKey);
const resend = new Resend(process.env.RESEND_API_KEY);

const BUCKET = "Applications";
const HR_EMAIL = process.env.HR_TEAM_EMAIL;
const SENDER_EMAIL = process.env.SENDER_EMAIL;

async function uploadResume(file) {
  const ext = path.extname(file.originalname).toLowerCase();
  const filePath = `resumes/${crypto.randomUUID()}${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });

  if (error) {
    throw new Error(`Resume upload failed: ${error.message}`);
  }

  return filePath;
}

async function send_email_carrers(req, res) {
  let resumePath;

  try {
    const {
      fullname,
      email,
      phone,
      position,
      linkedin,
      experience,
      message
    } = req.body;

    // Validate required fields
    if (!fullname?.trim() || !email?.trim() || !phone?.trim()) {
      return res.status(400).json({
        success: false,
        error: "Name, email, and phone are required."
      });
    }

    if (!message?.trim() || message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        error: "Please provide a message of at least 10 characters."
      });
    }

    if (linkedin && !/^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(linkedin)) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid LinkedIn URL."
      });
    }

    const resume = req.file;

    if (!resume) {
      return res.status(400).json({
        success: false,
        error: "Please upload your resume."
      });
    }

    // Upload resume
    resumePath = await uploadResume(resume);

    // Save application in Supabase PostgreSQL
    const { data: application, error: dbError } = await supabase
      .from("job_applications")
      .insert({
        name: fullname.trim(),
        email: email.trim(),
        phone: phone.trim(),
        position: position || null,
        linkedin_url: linkedin || null,
        years_experience: experience || null,
        message: message.trim(),
        resume_url: resumePath
      })
      .select("id, created_at")
      .single();

    if (dbError) {
      throw new Error(`Database error: ${dbError.message}`);
    }

    // Create a temporary private download link for HR
    const { data: signedData, error: signedError } =
      await supabase.storage
        .from(BUCKET)
        .createSignedUrl(resumePath, 60 * 60 * 24 * 7);

    if (signedError) {
      throw new Error(`Resume link error: ${signedError.message}`);
    }

    // Send notification to HR
    const hrResult = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [HR_EMAIL],
      replyTo: email.trim(),
      subject: `New Career Application: ${position || "General"} - ${fullname}`,
      html: `
        <h2>New Job Application</h2>
        <p><strong>Application ID:</strong> ${application.id}</p>
        <p><strong>Name:</strong> ${escapeHtml(fullname)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Position:</strong> ${escapeHtml(position || "Not specified")}</p>
        <p><strong>Experience:</strong> ${escapeHtml(experience || "Not specified")}</p>
        <p><strong>LinkedIn:</strong> ${
          linkedin
            ? `<a href="${escapeHtml(linkedin)}">View Profile</a>`
            : "Not provided"
        }</p>
        <h3>Cover Letter / Message</h3>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        <p><a href="${signedData.signedUrl}">Download Resume</a></p>
      `
    });

    if (hrResult.error) {
      throw new Error(`HR email failed: ${hrResult.error.message}`);
    }

    // Send confirmation to applicant
    const candidateResult = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [email.trim()],
      subject: "We received your application",
      html: `
        <h2>Hello ${escapeHtml(fullname)},</h2>
        <p>Thank you for applying to SecurWires.</p>
        <p>We have successfully received your application for
        <strong>${escapeHtml(position || "a career opportunity")}</strong>.</p>
        <p>Our team will review your application and contact you if
        there is a suitable opportunity.</p>
        <p>Best regards,<br>Team SecurWires</p>
      `
    });

    if (candidateResult.error) {
      // Application is already saved; log email failure separately.
      console.error("Candidate email failed:", candidateResult.error);
    }

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      applicationId: application.id
    });

  } catch (error) {
    console.error("Career application error:", error);

    // Clean up uploaded resume if the application was not completed.
    // Do not delete the file for email failures after DB insertion.
    if (resumePath && error.message.startsWith("Database error:")) {
      const { error: deleteError } = await supabase.storage
        .from(BUCKET)
        .remove([resumePath]);

      if (deleteError) {
        console.error("Resume cleanup failed:", deleteError);
      }
    }

    return res.status(500).json({
      success: false,
      error: "Unable to process your application. Please try again."
    });
  }
}

// Escape user-provided values before inserting them into HTML emails
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

export default send_email_carrers