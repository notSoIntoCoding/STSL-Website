import express from "express";
import { Pool } from 'pg'
import { Resend } from 'resend'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(express.json()) 

const db = new Pool({connectionString: process.env.DATABASE_URL})

const resend = new Resend(process.env.RESEND_API_KEY)

const SENDER_EMAIL = process.env.SENDER_EMAIL
const RECIEVER_EMAIL = process.env.HR_TEAM_EMAIL


async function send_email_contactUs(req, res){
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ message: "Fields are required" })
    }

    try {
        // saving  submission into SQL database
        const sqlQuery = `
            INSERT INTO contact_submissions (name, email, phone, subject, message)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, created_at;
        `;
        const dbResult = await db.query(sqlQuery, [name, email, phone, subject, message]);
        const submissionID = dbResult.rows[0].id;


        // Send email to securwires with all submitted fields
        const TeamEmailPromise = resend.emails.send({
            from: SENDER_EMAIL,
            to: [RECIEVER_EMAIL],
            replyTo: email, // Reply directly to the submitter when hitting "Reply" in inbox
            subject: `[New Contact Form] ${subject || 'No Subject'} - ${name}`,
            html: `
        <h2>New Form Submission Received</h2>
        <p><strong>Submission ID:</strong> ${submissionID}</p>
        <hr />
        <h3>Submitted Details:</h3>
        <ul>
          <li><strong>Full Name:</strong> ${name}</li>
          <li><strong>Email Address:</strong> <a href="mailto:${email}">${email}</a></li>
          <li><strong>Phone Number:</strong> ${phone || 'Not provided'}</li>
          <li><strong>Subject:</strong> ${subject || 'Not provided'}</li>
        </ul> 
        <hr />
        <h3>Message:</h3>
        <p style="white-space: pre-wrap; background-color: #f4f4f4; padding: 12px; border-radius: 4px;">${message}</p>
      `,
        });

        // send email to the user- auto reply confirmation
        const UserEmailPromise = resend.emails.send({
            from: SENDER_EMAIL,
            to: [email],
            subject: `We recieved your message ${name}`,
            html: `
                <p>Thank you for reaching out to us. We have received your message regarding "<strong>${subject || 'General Inquiry'}</strong>".</p>
                <p>A team member will review your inquiry and get back to you shortly.</p>
                <br />
                <p>Best regards,</p>
                <p><strong>SecurWires Support Team</strong></p>`,
        })

        await Promise.all([UserEmailPromise, TeamEmailPromise]);
        // await Promise(TeamEmailPromise)

        return res.status(200).json({
            success: true,
            message: `Mail Sent and saved successfully!`,
            submissionID,
        });

    } catch (err) {
        console.error("Error: Failed to process the contact form, Please try again", err);
        return res.status(500).json({message: "Internal server error"})
    }
};

export default send_email_contactUs