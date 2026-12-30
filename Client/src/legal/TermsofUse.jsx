import "./LegalPage.css";

const COMPANY = {
  name: "SecurWires Technologies & Services LLP",
  short: "STSL",
  email: "info@securwires.com",
  address:
    "SecurWires Technologies & Services LLP 501, Shivam IT Park,Plot No. A-198, Road No. 16Z, Wagle Estate Thane(west)- 400604, Maharashtra, India",
};

const LAST_UPDATED = "July 2026";

const POLICIES = [
  {
    label: "Terms of Use",
    title: "SecurWires Terms Of Use",
    // 1. Rewritten structure: Each item now has a 'type' and 'text'
    body: [
      {
        type: "paragraph",
        text: "IMPORTANT: This Subscription Agreement and Terms of Service (referred to herein as this “Agreement”) governs your use of the SecurWires Technologies and Services LLP (“SecurWires”) products, services and website(s). Read this Agreement in full before accessing or using the SecurWires products and services (collectively, the “Services”) or the SecurWires website(s), including the software, data and other content contained in or available through such website(s) (collectively, the “Site”). You must accept this Agreement before using the Services or the Site. IF YOU DO NOT AGREE TO THE TERMS AND CONDITIONS OF THIS AGREEMENT, YOU MAY NOT USE THE SERVICES OR THE SITE.\n\nBY CLICKING THE BOX INDICATING YOUR ACCEPTANCE OR BY EXECUTING AN ORDER FORM THAT REFERENCES THIS AGREEMENT, YOU ACCEPT AND AGREE TO ALL OF THE TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU ARE ABLE TO USE THE SERVICES OR ACCESS THE SITE WITHOUT CLICKING THE BOX INDICATING YOUR ACCEPTANCE OF THIS AGREEMENT OR EXECUTING AN ORDER FORM, YOUR ACCESS OR USE OF THE SERVICES OR THE SITE WILL CONSTITUTE YOUR ACCEPTANCE OF THIS AGREEMENT. BY ACCEPTING THIS AGREEMENT, YOU REPRESENT AND WARRANT THAT YOU ARE AN AUTHORIZED REPRESENTATIVE OF THE COMPANY OR OTHER ENTITY FOR WHICH YOU ARE ENTERING INTO THIS AGREEMENT, WITH THE AUTHORITY TO BIND IT TO THE TERMS OF THIS AGREEMENT, OR THAT AN AUTHORIZED REPRESENTATIVE PREVIOUSLY HAS ACCEPTED AND AGREED TO THIS AGREEMENT ON BEHALF OF SUCH COMPANY OR ENTITY. IF YOU DO NOT HAVE THE AUTHORITY TO ENTER INTO THIS AGREEMENT ON BEHALF OF YOUR COMPANY OR OTHER ENTITY AND SOMEONE WITH SUCH AUTHORITY HAS NOT PREVIOUSLY ACCEPTED THIS AGREEMENT ON ITS BEHALF, YOU MAY NOT USE THE SERVICES OR THE SITE.\n\nThe capitalized terms “You” and “Your” as hereafter used in this Agreement shall refer to the company or other entity for which you are accepting this Agreement or using the Services or the Site, and its affiliated entities. For purposes of the preceding sentence, the term “affiliated entities” means any entity that directly or indirectly controls, is controlled by or under common control with such company or entity.\n\nUpon acceptance by You, this Agreement will be a binding legal agreement between SecurWires and You governing Your use of the Services and the Site. Please note that each of the restrictions, limitations and conditions contained in this Agreement apply to You and to each individual using the Services or the Site who is employed or engaged by You, or who otherwise obtained access to the Services or the Site through his or her association with You.\nIF YOU ARE A SECURWIRES COMPETITOR, YOU MAY NOT USE OR ACCESS THE SERVICES OR THE SITE WITHOUT SECURWIRES PRIOR WRITTEN CONSENT.",
      },
      {
        type: "subheading",
        text: "1. Services",
      },
      {
        type: "subheading",
        text: "1.1. Ordered Services",
      },
      {
        type: "paragraph",
        text: "The scope or type of Services to be provided to You, the pricing for such Services and other information specific to Your order of Services will be set forth in a sales order form or proposal provided by SecurWires and accepted by You (“Your Order Form or Proposal”); provided. However if You request modifications to the scope of Services that SecurWires provides to You either during an existing subscription/project term or upon the commencement of a new subscription/project term, and SecurWires agrees to the modifications, SecurWires thereafter will provide You with a revised version of Your Order Form/Proposal (or a new sales order form) setting forth the modified scope of Services and, if applicable, modified pricing for such modified scope of Services and the date upon which such modified scope of Services and modified pricing will become effective. If there is a conflict between the terms of this Agreement and Your Order Form or Proposal, Your Order Form or Proposal will govern.",
      },
      {
        type: "subheading",
        text: "1.2. User Limits",
      },
      {
        type: "paragraph",
        text: "The number of Your employees and contractors that are permitted to use the Services is set forth in Your Order Form or Proposal (e.g. “Permitted Number of Users”). Your Administrator is responsible for keeping track of each unique individual within Your company or other entity who is permitted to access or otherwise utilize the Services. User passwords and account information may not be shared between multiple individuals. In no event may the Services be utilized by, or user accounts be maintained for, more than the Permitted Number of Users. If You have reached or will reach the Permitted Number of Users and desire to provide access to the Services to additional individuals, You must either (a) increase the Permitted Number of Users under Your Order Form or Proposal (and begin paying the corresponding increase in fees) or (b) reassign user account information from individuals who will no longer require access to the Services (in which case You will disable the accounts for such individuals and no longer provide them access to the Services) so that the number of Your employees or contractors who are able to access and utilize the Services does not exceed the Permitted Number of Users. You may increase the Permitted Number of Users under Your Order Form or Proposal by sending an e-mail to SecurWires at sales@securwires.com identifying the total number of additional users for whom You will be maintaining accounts, following which You will be charged for each new user at the same per-user price identified in Your Order Form or Proposal. If You exceed the Permitted Number of Users at any time, SecurWires may begin charging You for such additional users at the beginning of the payment period during which such additional users were first provided access to the Services.",
      },
      {
        type: "subheading",
        text: "1.3. Free Trails",
      },
      {
        type: "paragraph",
        text: "If You are provided with a free trial of any Services, You are permitted to use the designated Services and the Site on a trial basis, free of charge, until the earlier of (a) the stated conclusion of Your free trial period, (b) the commencement of Your paid subscription for such Services or (c) the termination of this Agreement in accordance with Section 8.2 below. Any such free trial will be subject to the additional limitations and requirements set forth in the free trial offer including restrictions on duration of use, accessible features/functionality and number of users. NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED IN THIS AGREEMENT OR OTHERWISE, ALL SERVICES PROVIDED UNDER A FREE TRIAL OR FREE SERVICES ARE PROVIDED “AS IS” AND WITHOUT WARRANTY OF ANY KIND. ANY DATA YOU ENTER INTO THE SITE, AND ANY CUSTOMIZATION MADE TO THE SERVICES BY OR FOR YOU, DURING THE FREE TRIAL / SERVICS PERIOD MAY BE LOST UNLESS YOU PURCHASE A SUBSCRIPTION / PRODUCT / SERVICE TO THE SAME SERVICES AS THOSE COVERED BY THE TRIAL OR EXPORT SUCH DATA BEFORE THE TRIAL PERIOD ENDS.",
      },
      {
        type: "subheading",
        text: "1.4. Support",
      },
      {
        type: "paragraph",
        text: "During the term of this Agreement, SecurWires shall use its commercially reasonable efforts to provide you with support and maintenance for the Services and the Site as set forth in the SecurWires Service Level Agreement (“SecurWires SLA”), as such SecurWires SLA may be updated and modified from time to time.",
      },
      {
        type: "subheading",
        text: "2. Registration and Access",
      },
      {
        type: "paragraph",
        text: "In connection with Your use of the Site, You are required to provide certain registration information including the name, phone number and e-mail address for Your designated SecurWires account administrator (“Your Administrator”). Your Administrator is responsible for providing access information (other than user passwords) to Your authorized personnel who can then use such information to access the Services and the Site during the term of this Agreement (or until their access is earlier terminated as set forth in this Agreement). Your authorized personnel will be responsible for creating their own individual passwords for access to the Services and the Site. You are responsible for ensuring that Your personnel maintain the confidentiality of all passwords that they create and/or use to access the Services and the Site. You shall ensure that any of Your employees or contractors having access rights to the Services or the Site who are terminated (either voluntarily or involuntarily) or who no longer require access to the Services or the Site will have their access rights terminated. You shall use commercially reasonable efforts to prevent unauthorized use of the Services and the Site by Your employees, contractors and other third parties and agree to report to SecurWires promptly any unauthorized access to or use of the Services or the Site of which You become aware during the term of this Agreement. Each of Your employees and contractors who access the Services and the Site, upon accepting this Agreement or accessing the Services or the Site, agree to comply with all of the terms and restrictions related to use of the Services and the Site as set forth herein. Notwithstanding the immediately preceding sentence, You must ensure compliance with the terms of this Agreement by each of Your employees and contractors, and other individuals under Your control, who access or use the Services or the Site. In addition to any other remedies available to it hereunder, SecurWires reserves the right to terminate the account and access rights of any individual if SecurWires believes in good faith that such individual has violated the terms of Section 3.2 or Section 5.2 of this Agreement. You are responsible for all access to and use (or misuse) of the Services and the Site under Your account or by any individual who gained access to the Services or the Site as a result of his or her association with You and for any damage to the Site or SecurWires that occurs as a result of such access or use.",
      },
      {
        type: "subheading",
        text: "3. Licenses, Restrictions and Proprietary Rights",
      },
      {
        type: "subheading",
        text: "3.1. License to Use Services and Site",
      },
      {
        type: "paragraph",
        text: "Subject to the terms and conditions of this Agreement and, if applicable, Your Order Form or Proposal (including the restrictions and limitations set forth in Section 3.2 below and the user limits described in Section 1.2 above), SecurWires hereby grants You a limited, non-exclusive, non-transferable right and license under its applicable intellectual property rights to use the Site and the Services described in Your Order Form or Proposal during the term of this Agreement.",
      },
      {
        type: "subheading",
        text: "3.2. Restrictions",
      },
      {
        type: "paragraph",
        text: "The rights granted to You in this Agreement are subject to the following restrictions: You (including each of Your employees, consultants and other individuals affiliated with You) shall not (a) copy, modify, make derivative works based on, or publicly display or perform the Services or the Site (or any portion thereof), other than as expressly permitted under this Agreement and, if applicable, Your Order Form or Proposal, (b) distribute, sell, rent, lease, transfer or sublicense or provide access to third parties to the Services or the Site (or any portion thereof); (c) decompile, reverse engineer, disassemble or otherwise determine or attempt to determine the source code of any software included in the Services or the Site; (d) copy, frame or mirror any part or content of the Site or the Services, other than copying or framing on Your own intranets or otherwise for Your own internal business purposes; (e) analyze, use or otherwise access the Services or the Site to build a similar or competitive product or service, to copy its features or functionality or for any other benchmarking or competitive purpose; (f) access or attempt to access the Services or the Site improperly or use the Services or the Site other than as permitted by this Agreement and, if applicable, Your Order Form or Proposal, (g) use the Services with any application not supported by SecurWires, (h) disrupt, interfere with, or intentionally damage or impede the Services or the Site (or attempt to do so) , (i) provide or submit to SecurWires, post to the Site, or use the Services to store or transmit, any content or information that is libellous, defamatory, vulgar, obscene, harassing, abusive, harmful to children, or unlawful or that violates the privacy or intellectual property rights of a third party, (j) modify the Services or the Site, or any software or other content included therein, in any way that infringes the intellectual property rights of a third party, (k) upload or transmit to the Site or through the Services any computer virus, worm, Trojan horse or other malicious code, (l) advertise or offer to sell any products or services or conduct surveys or contests through the Services or the Site, (m) harvest, mine or otherwise collect data from others through the Services or the Site without their consent, (n) use the SecurWires proxy or SecurWires domain to transmit spam, chain letters or other similar unsolicited e-mails, hack into a third party website, or mask an identity or location, or (o) permit, or provide assistance to, any other party in doing any of the foregoing. You (including each of Your employees, consultants and other individuals affiliated with You) agree to use the Services and the Site only in compliance with all applicable laws and regulations.",
      },
      {
        type: "subheading",
        text: "3.3. Ownership",
      },
      {
        type: "paragraph",
        text: "SecurWires and its licensors retain ownership of the Services, the Site and all software, data and other content contained therein or provided by SecurWires in connection with the Services or the Site. Subject to the limited rights and licenses expressly granted under this Agreement, all right, title and interest in and to the Services and the Site (and all software, data and other content contained therein or provided by SecurWires in connection therewith), including all intellectual property rights therein, is owned by, and shall remain the exclusive property of, SecurWires and its licensors. As between You and SecurWires, You retain sole ownership of, and retain all right, title and interest in, Your data and other information that You post or provide to SecurWires in connection with Your use of the Services and the Site (“Your Information”), subject to SecurWires right to use Your Information in the provision of Services to You and as otherwise set forth in this Agreement.",
      },
      {
        type: "subheading",
        text: "3.4. License to SecurWires to Use Suggestions and Modifications",
      },
      {
        type: "paragraph",
        text: "You grant to SecurWires a royalty-free, worldwide, sub-licensable, transferable, irrevocable, perpetual right and license to use and/or incorporate into the Services and/or the Site (or any component thereof), any modifications, enhancements, ideas or suggestions that You or Your employees, contractors, agents, or customers request, recommend, suggest or otherwise provide to SecurWires relating in any way to the operation, features or functionality of the Services or the Site (including the right to copy, modify, distribute and publicly perform and display any such modifications, enhancements, ideas and/or suggestions).",
      },
      {
        type: "subheading",
        text: "3.5. Trademarks and Copyright Notices",
      },
      {
        type: "paragraph",
        text: "ll trademarks, logos and service marks contained in the Site or the software or other content associated with the Services (“Marks”) are the property of SecurWires or other third parties. You are not permitted to use any Mark without the prior written consent of its owner except as otherwise expressly permitted under this Agreement. You may not delete or falsify any copyright notices, author attributions or other proprietary designations contained in content located on the Site or accessed through the Services.",
      },
      {
        type: "subheading",
        text: "3.6. Copyright Policy",
      },
      {
        type: "paragraph",
        text: "SecurWires respects the intellectual property of others and asks that its customers do the same. SecurWires has adopted and implemented a policy respecting copyright law that provides for removal of infringing materials. If You believe that one of our users is, through the use of our Site or Services, unlawfully infringing the copyright(s) in a work, and You wish to have the allegedly infringing material removed, please email the details to info@securwires.com.",
      },
      {
        type: "subheading",
        text: "3.7. Additional Duties Related to Your Use of the Services and the Site",
      },
      {
        type: "paragraph",
        text: "As between You and SecurWires, You shall be solely responsible for the accuracy, integrity and legality of Your Information. You agree to indemnify and hold harmless SecurWires, its subsidiaries, and their respective affiliates, officers, directors, employees, contractors and agents, from and against any losses, costs (including attorney’s fees), damages, claims, suits, proceedings, settlements and causes of action arising out of or related to (a) Your Information, (b) any breach by You of Section 3.2 of this Agreement, (c) the misuse of the Services or the Site by Your employees, contractors or other individuals who gained access to the Services or the Site as a result of their association with You, or (d) any breach or alleged breach by You of an agreement between You and a third party (including, without limitation, Your customers, clients, suppliers, employees and contractors) or any other claim from a third party related to Your relationship with, or duties owed to, such party.",
      },
      {
        type: "subheading",
        text: "4. Fees and Billing",
      },
      {
        type: "subheading",
        text: "4.1. Fees",
      },
      {
        type: "paragraph",
        text: "You shall pay to SecurWires the fees set forth on Your Order Form or Proposal on the dates or at the intervals set forth therein. In the event that the pricing as set forth in Your Order Form or Proposal is revised pursuant to Section 1.1 or 1.2 above, You shall pay the revised pricing thereafter (as required by the revised order form or proposal and prorated, as applicable, for the payment period during which the pricing is revised). All payment obligations are non-cancellable and all fees (a) are quoted and payable in INR, (b) are non-refundable (other than as expressly provided in Section 8.3 below), and (c) reflect services purchased and not actual usage. You agree that Your purchase of Services under this Agreement is not contingent on the availability of any future features or functionality. SecurWires may unilaterally modify the fee for the Services (or any portion thereof) by providing written notice to You of such modifications at least thirty (30) days prior to the end of the thencurrent subscription term, with the modified pricing to be effective upon the start of the immediately succeeding subscription or service term.",
      },
      {
        type: "subheading",
        text: "4.2. Invoicing and Payment",
      },
      {
        type: "paragraph",
        text: "SecurWires will issue invoices to You in advance or as the case may be for all Services purchased under Your Order Form or Proposal during the initial subscription term and all renewal subscription terms (as contemplated by Section 8.1 below) in accordance with the billing frequency set forth in Your Order Form or Proposal. All invoiced charges are due 15 days following the invoice date or such number of days following the invoice date as is set forth in Your Order Form or Proposal. Invoices will be sent to Your Primary Contact (or other individual identified by You) at the e-mail address specified for that individual and You will be responsible for providing SecurWires with updated contact information as applicable. Alternatively, You may pay by credit card in which case You will provide SecurWires with valid credit card information and will ensure that such credit card information remains valid and updated until all of Your payment obligations are satisfied under this Agreement. If paying by credit card, You authorize SecurWires to charge the credit card for all purchased Services listed in Your Order Form or Proposal and all renewal subscription terms (as contemplated by Section 8.1 below). Such charges will be made in advance in accordance with the billing frequency set forth in Your Order Form or Proposal, if applicable.",
      },
      {
        type: "subheading",
        text: "4.3. Taxes",
      },
      {
        type: "paragraph",
        text: "You are responsible for paying any and all taxes, duties, levies, tariffs and other governmental assessments imposed or assessed by any federal, central, state, local or foreign jurisdiction (collectively, “Taxes”) related to or arising out of Your use of the Site and Your purchase and use of the Services (other than taxes assessable against SecurWires based on its income, property or employees). The amount of any such Taxes, which You hereby agree to pay, will be added to Your next invoice or payment or subsequently billed to You. In the event SecurWires is required to pay any such Taxes, You agree to promptly reimburse SecurWires in full for such amount following notice or invoice from SecurWires. To the extent that You have a valid tax exemption for any such Taxes, You must provide SecurWires with a valid tax exemption certificate authorized by the applicable taxing authority in lieu of payment of such Taxes.",
      },
      {
        type: "subheading",
        text: "4.4. Late Charges and Penalties",
      },
      {
        type: "paragraph",
        text: "If You do not make timely payment in accordance with the terms of this Agreement and, if applicable, Your Order Form or Proposal, SecurWires reserves the right to charge interest at the rate of 2% of the outstanding balance per month, or, if lower, the maximum rate permitted by applicable law, from the date such payment was due until the date paid. In the event that any payment is more than thirty (30) days late, SecurWires may, without limiting any other right or remedy available to it, suspend Your access to the Site and SecurWires’ provision of the Services hereunder until such amounts are paid in full. SecurWires shall not assess a late charge or suspend access to the Site or provision of the Services under this Section 4.4 if the past-due charges are, in SecurWires’ discretion, under reasonable and good-faith dispute and You are working diligently with SecurWires to resolve the dispute.",
      },
      {
        type: "subheading",
        text: "5. Confidentiality",
      },
      {
        type: "subheading",
        text: "5.1. Definition",
      },
      {
        type: "paragraph",
        text: `As used herein, "Confidential Information" means all confidential information disclosed or made available by a party ("Disclosing Party") to the other party ("Receiving Party") in connection with SecurWires’ provision of the Services to You, whether orally or in writing, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information. Without limiting the foregoing, (a) each party’s Confidential Information shall include its business, marketing and sales plans, financial and technical information and information related to its current or planned products and services, (b) Your Confidential Information shall include Your Information and (c) SecurWires Confidential Information shall include all software, technology, information and other content contained in the Site or provided in connection with the Services, along with any SecurWires third party information entrusted to SecurWires and shared with You in the course of SecurWires’ provision of the Services.`,
      },
      {
        type: "subheading",
        text: "5.2. Obligations",
      },
      {
        type: "paragraph",
        text: "The Receiving Party shall hold in confidence and not disclose to any third party the Disclosing Party’s Confidential Information, except as otherwise approved in writing by the Disclosing Party. The Receiving Party shall not use the Disclosing Party’s Confidential Information other than as permitted by this Agreement. The Receiving Party shall protect the Disclosing Party’s Confidential Information using at least the same degree of care that it uses to protect its own confidential information of similar kind, but in no event less than a reasonable degree of care, and shall limit access to the Disclosing Party’s Confidential Information to those of its employees and consultants having a need to know and who are subject to an agreement with the Receiving Party that contains nondisclosure and non-use obligations at least as restrictive as those contained herein. Each party will promptly notify the other in the event that it becomes aware of any loss or unauthorized disclosure of the other party’s Confidential Information. Notwithstanding the foregoing, a Receiving Party shall have no obligation under this Section 5.2 with respect to any Disclosing Party Confidential Information that (a) was in the public domain or generally known to the public at the time it was provided or made available to the Receiving Party by the Disclosing Party, or subsequently enters the public domain or becomes generally known through no breach of this Agreement by the Receiving Party, (b) the Receiving Party can show was either known by the Receiving Party prior to the time it was provided or made available by the Disclosing Party, or subsequently received from a third party without breach of confidentiality obligations owed to the Disclosing Party, or (c) the Receiving Party can show was independently developed by the Receiving Party (as evidenced by the Receiving Party’s written records). In addition, the Receiving Party may disclose the Disclosing Party’s Confidential Information to the extent such disclosure is required by law or a valid order of a court or other governmental body having jurisdiction, provided that the Receiving Party provides the Disclosing Party with reasonable prior written notice of such disclosure (to the extent legally permitted) and cooperates with the Disclosing Party in any lawful action to contest or limit such disclosure. Notwithstanding anything contained in this Section 5.2 to the contrary, SecurWires shall be permitted to (i) provide access to Your Information to providers of third-party services and/or applications utilized in SecurWires’ provision of the Services and (ii) disclose Your Confidential Information to its affiliated entities (and their employees and contractors) as it deems necessary or advisable in connection with the provision of the Services to You.",
      }, 
      {
        type: "paragraph",
        text: "Certain of Your Information or other data that You provide in connection with Your use of the Site and our provision of the Services may be stored on a cloud computing platform controlled by a third party. SecurWires believes that third-party platform to be highly secure but can provide no assurance that Your Information or other data stored on such platform will be free from access or discovery by a third party. You acknowledge and agree that SecurWires is not responsible for, and shall have no liability with respect to, any dissemination or discovery of Your information or data (including Your Confidential Information) that occurs as a result of that third-party platform being breached or improperly accessed or used or through the intentional misconduct or negligence of the third party’s employees, contractors or agents.",
      }, 
      {
        type: "subheading",
        text: "6. Warranty and Disclaimers.",
      },
      {
        type: "subheading",
        text: "6.1. Warranty",
      },
      {
        type: "paragraph",
        text: "SecurWires warrants to You that, subject to Section 13.10 below, the Services (other than those provided under a free trial) will be provided substantially in accordance with the online documentation for such Services posted by SecurWires on its web site, as such documentation may be updated from time to time. Your exclusive remedy, and SecurWires’ sole liability, for any breach of the above warranty shall be for You to terminate this Agreement in accordance with Section 8.2 below, citing the manner in which performance does not substantially conform to the documentation, if the breach of warranty is not remedied by the end of such twenty (20) day period.",
      },
      {
        type: "subheading",
        text: "6.2. Warranty Disclaimer",
      },
      {
        type: "paragraph",
        text: "SECURWIRES MAKES NO WARRANTIES, EXPRESS, IMPLIED, STATUTORY OR OTHERWISE, WITH RESPECT TO THE SERVICES, SOFTWARE OR OTHER CONTENT, MATERIALS OR INFORMATION PROVIDED OR MADE AVAILABLE IN CONNECTION WITH THIS AGREEMENT OTHER THAN AS EXPRESSLY SET FORTH IN SECTION 6.1 AND THE SECURWIRES SLA, AND SECURWIRES DISCLAIMS ALL IMPLIED WARRANTIES INCLUDING ANY AND ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE OR NONINFRINGEMENT OR IMPLIED WARRANTIES ARISING FROM COURSE OF PERFORMANCE, DEALING, USAGE OR TRADE. WITHOUT LIMITING THE FOREGOING, SECURWIRES PROVIDES NO WARRANTY THAT USE OF THE SERVICES OR THE SITE WILL BE SECURE OR FREE FROM BUGS, VIRUSES OR ERROR (OTHER THAN AS EXPRESSLY WARRANTED IN SECTION 6.1 ABOVE), THAT THE SERVICES OR THE SITE, OR ANY FEATURES OR FUNCTIONALITY THEREOF, WILL BE UNINTERRUPTED OR AVAILABLE WHEN NEEDED (OTHER THAN AS EXPRESSLY PROVIDED IN THE SECURWIRES SLA) OR THAT THE DATA AND INFORMATION YOU PROVIDE IN CONNECTION WITH USE OF THE SERVICES AND THE SITE WILL BE SECURE, BACKED-UP OR PRESERVED. THE FOREGOING DISCLAIMERS AND LIMITATIONS SHALL APPLY TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW. YOU ACKNOWLEDGE THAT, FOLLOWING THE TERMINATION OF THIS AGREEMENT, SECURWIRES WILL HAVE NO OBLIGATION TO RETAIN OR STORE ANY DATA OR OTHER INFORMATION THAT YOU SUBMIT TO OR THROUGH THE SERVICES OR THE SITE. YOU ARE ADVISED TO BACK UP AND STORE ANY DATA OR OTHER INFORMATION THAT YOU SUBMIT TO OR USE WITH THE SERVICES AND THE SITE AND, SPECIFICALLY, TO BACKUP AND STORE SUCH DATA AND INFORMATION PRIOR TO THE TERMINATION OF THIS AGREEMENT.",
      },
      {
        type: "subheading",
        text: "7. Limitation of Liability.",
      },
      {
        type: "paragrapgh",
        text: "IN NO EVENT SHALL SECURIWRES’ AGGREGATE LIABILITY ARISING UNDER OR RELATED TO THIS AGREEMENT (INCLUDING THE SECURWIRES SLA) ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY OR OTHERWISE, EXCEED THE GREATER OF (1) THE AGGREGATE AMOUNT PAID TO SECURWIRES BY YOU FOR THE SERVICES PROVIDED DURING THE 6 MONTHS PRECEDING THE DATE THE CAUSE OF ACTION AROSE OR (2) INR 10000.00 IN NO EVENT SHALL SECURWIRES, OR ITS LICENSORS, BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY LOST PROFITS, LOST BUSINESS, LOST DATA, FOR COSTS OF PROCUREMENT OF SUBSTITUTE PRODUCTS OR SERVICES, OR FOR ANY INDIRECT, SPECIAL, INCIDENTAL, EXEMPLARY, PUNITIVE OR CONSEQUENTIAL DAMAGES OF ANY KIND ARISING OUT OF OR IN CONNECTION WITH THIS AGREEMENT OR ANY SERVICES PROVIDED HEREUNDER. HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY OR OTHERWISE. THE LIMITATIONS SET FORTH IN THIS SECTION SHALL APPLY EVEN IF SECURWIRES HAS BEEN ADVISED, OR SHOULD HAVE BEEN AWARE, OF THE POSSIBILITY OF SUCH DAMAGES AND NOTWITHSTANDING ANY FAILURE OF ESSENTIAL PURPOSE OF ANY LIMITED REMEDY. THE FOREGOING LIMITATIONS SHALL NOT APPLY TO THE EXTENT PROHIBITED BY APPLICABLE LAW.",
      },
      {
        type: "subheading",
        text: "8. Term and Termination.",
      },
      {
        type: "subheading",
        text: "8.1. Term of Agreement",
      },
      {
        type: "paragrapgh",
        text: "This Agreement commences and becomes effective on the date it is first accepted by or on behalf of You and, unless otherwise terminated in accordance with this Section 8, remains in effect until the conclusion of the initial subscription term set forth on Your Order Form or Proposal, provided, however, that the term of this Agreement and Your subscription to the Services listed on Your Order Form or Proposal, shall be extended automatically for additional, successive, oneyear periods unless either party provides written notice of termination to the other party no later than thirty (30) days prior to the conclusion of the then-current subscription term. If such notice of termination is timely provided, this Agreement shall terminate upon the end of such then-current subscription term.",
      },
      {
        type: "subheading",
        text: "8.2. Termination for Cause",
      },
      {
        type: "paragrapgh",
        text: "Either party may terminate this Agreement for cause upon twenty (20) days written notice to the other party of a material breach of this Agreement by such other party if such breach remains uncured at the expiration of such period. Additionally, SecurWires may terminate this Agreement for cause immediately if SecurWires believes that You or any of Your employees or other individuals under Your control have breached, in any material respect, any of the provisions of Sections 3.2 or 5.2 of this Agreement.",
      },
      {
        type: "subheading",
        text: "8.3. Effect of Termination",
      },
      {
        type: "paragrapgh",
        text: "Upon termination of this Agreement, all rights and licenses granted to You (and any employee, contractor or individual under Your control) to access and use the Services and the Site shall cease immediately and Your (and their) access to the Services and the Site will be disabled and discontinued. YOU ACKNOWLEDGE THAT FOLLOWING TERMINATION OF THIS AGREEMENT YOU MAY LOSE INFORMATION AND DATA THAT YOU STORED IN, OR OBTAINED THROUGH USE OF, THE SERVICES AND THE SITE. IT IS YOUR SOLE RESPONSIBILITY TO BACKUP AND PRESERVE THIS INFORMATION AND DATA PRIOR TO THE TERMINATION OF THIS AGREEMENT. Notwithstanding the foregoing, the following sections (or portions thereof) of this Agreement, and the rights and obligations thereunder, shall survive any expiration or termination of this Agreement: 3.2 through 3.7 (inclusive), 4 (as it relates to any unpaid fees owed for Services), 5, 6, 7, 8.3, 11 and 13, along with the final sentence of Section 2 and the disclaimers contained in Sections 1.3 and 9. In no event shall termination of this Agreement relieve You of the obligation to pay SecurWires any fees payable with respect to the Services provided by SecurWires prior to the effective date of termination. If You terminate this Agreement in accordance with Section 8.2, SecurWires will refund to You any prepaid fees for the period of time following the effective date of termination of this Agreement.",
      },
      {
        type: "subheading",
        text: "9. Third-Party Applications",
      },
      {
        type: "paragrapgh",
        text: "The Services are designed to interoperate with certain third-party applications and services (“ThirdParty Applications”). You acknowledge and agree that Your use of, and any warranties respecting, any such Third-Party Applications are governed by a separate agreement between You and the provider of such Third-Party Application and that SecurWires has no responsibility or liability related to the performance or Your use of Third-Party Applications. If You install or enable a Third-Party Application for use with the Services or the Site, you hereby (a) grant SecurWires the right to permit the provider of such Third-Party Application to access Your Information and accounts and (b) agree to grant SecurWires access to Your accounts for such Third-Party Applications, in each case as required for the interoperation of the Third-Party Applications with the Services and/or the Site. SecurWires is not responsible for any disclosure, loss, or corruption of Your Information resulting from access by a ThirdParty Application.",
      },
      {
        type: "subheading",
        text: "10. Modifications to Features and Functionality",
      },
      {
        type: "paragrapgh",
        text: "You acknowledge and agree that SecurWires has the right to modify the features and functionality of the Services and the Site from time to time without prior notice to You, including the right to discontinue any feature or functionality. Without limiting the foregoing, SecurWires has the right to discontinue any features of the Services or the Site that rely on third-party tools and/or applications (including APIs, content delivery networks and computational tools) in the event that such tools and/or applications are no longer available to SecurWires or are no longer available on terms that SecurWires deems to be commercially reasonable. SecurWires will not modify or discontinue features or functionality in a manner that, in its good faith judgment, substantially diminishes the Services for which You have a paid subscription without making an appropriate adjustment to the fees You are paying for the Services during the period of time that SecurWires deems such Services to be substantially diminished. You acknowledge that the preceding sentence does not apply to temporary unavailability of features or functionality as a result of site maintenance, outages, bugs, the circumstances specified in Section 13.10 below, or otherwise.",
      },
      {
        type: "subheading",
        text: "11. User Forums; Third-Party Links",
      },
      {
        type: "paragraph",
        text: "In the event that SecurWires hosts or otherwise provides access to any user forums, chat rooms, bulletin board services, news groups or other information or message sharing services through the Site or the Services (collectively, “User Forums”), You (including each of Your employees, consultants and other individuals affiliated with You) acknowledge that SecurWires has no obligation to monitor such User Forums but that it reserves the right to review materials posted to or included in such User Forums, to remove any such materials in its sole discretion, and to terminate Your access to such User Forums without notice if it determines in its sole good faith discretion that You have violated any of the terms of this Agreement in connection with Your use of such User Forums. SecurWires also reserves the right to terminate the access of any individual user without notice if it determines in its sole good faith discretion that such individual has violated any of the terms of this Agreement in connection with his or her use of the User Forums. Additionally, SecurWires reserves the right to report to law enforcement authorities any illegal activities conducted by You or Your personnel through, or in connection with, User Forums. SecurWires does not control or endorse any information posted to or included in User Forums and disclaims any liability with regard to information posted to or included in a User Forum or any actions taken or decisions made in reliance on any information contained in a User Forum. The Site, including any available User Forums, may include hyperlinks to third party websites or resources. SecurWires has no control over and is not responsible in any way for any such third-party websites or resources or their availability. You (including each of Your employees, consultants and other individuals affiliated with You) use all links to third-party websites and resources at Your/your own risk and You/you acknowledge and agree that SecurWires is not liable for any loss or damage that may occur to You/you or Your/your data, computer or systems, or for any objectionable material You/you may access, through or as a result of Your/your use of such third-party websites or resources. SecurWires does not endorse any products, services, advertising, or other materials on or available through such third-party websites or resources. Your/your use of third-party websites and resources will be governed by separate terms of use between You/you and the applicable third party. You/you should review applicable terms and policies, including privacy and data gathering practices, of any third-party websites You/you access.",
      },
      {
        type: "subheading",
        text: "12. Government Use",
      },
      {
        type: "paragrapgh",
        text: "If the Services or the Site, or any portion thereof, are provided or made available for use by a government agency or body, the rights granted in the Services and the Site (and all technical data and software associated therewith) to such government agency or body include only those rights customarily provided to the other users of the Services and the Site as described in this Agreement. All technical data, software and content included within the Services and the Site were developed exclusively at private expense. If a government agency or body has a need for rights not conveyed under these terms, it must negotiate with SecurWires to determine if there are acceptable terms for transferring such rights, and a mutually accepted written addendum specifically conveying such rights must be included in any applicable agreement.",
      },
      {
        type: "subheading",
        text: "13. General Provisions",
      },
      {
        type: "subheading",
        text: "13.1. Governing Law and Venue",
      },
      {
        type: "paragrapgh",
        text: "This Agreement and performance by the parties hereunder shall be construed in accordance with the laws of the State of Maharashtra, India, without regard to conflicts of law’s provisions thereof. You and SecurWires consent to the exclusive jurisdiction of, and venue in, the state and courts within the Thane District of Maharashtra for any action or proceeding arising from or relating to this Agreement. Notwithstanding the foregoing, SecurWires may seek injunctive or other equitable relief to protect its intellectual property rights in any court of competent jurisdiction.",
      },
      {
        type: "subheading",
        text: "13.2. Export Compliance",
      },
      {
        type: "paragrapgh",
        text: "You acknowledge and agree that the Site and the Services provided by SecurWires under this Agreement may be subject to restrictions and controls imposed by the Indian Government. You represent and warrant that (a) You will not export or provide any software or other information or data provided or made available by SecurWires under this Agreement into any country or to any individual (including Your employees and other personnel) in violation of such restrictions or controls, or any other applicable export laws, rules or regulations and (b) You are not named on any government list of persons or entities prohibited from receiving exports.",
      },
      {
        type: "subheading",
        text: "13.3. Notices",
      },
      {
        type: "paragrapgh",
        text: "All notices required or permitted under this Agreement will be in writing and sent as follows: (a) for notices to be provided to SecurWires - by an e-mail from Your Administrator, President or Chief Executive Officer to finance@securwires.com and (b) for notices to be provided to You – by email or physical mail to the individual that You designate as Your Administrator at the address provided for such individual. If SecurWires has not received information for such individual or if such information is outdated, SecurWires may direct all notices to You to Your Chief Executive Officer, President or any other officer of Yours at Your principal business address (or, if applicable, Your principal business address in India) or to any such individual’s e-mail address at the organization. Notices will be deemed received when sent by electronic mail or confirmed facsimile, three business days after having been sent by registered or certified mail/courier, or one business day after deposit with a commercial express courier specifying next day delivery. Each party may change its address and contact person for notice by giving written notice to the other party as described herein.",
      },
      {
        type: "subheading",
        text: "13.4. Entire Agreement and Modifications to Terms",
      },
      {
        type: "paragrapgh",
        text: "This Agreement, together with Your Order Form or Proposal, if any, constitutes the entire agreement between You and SecurWires with respect to the subject matter hereof, and supersedes all prior and contemporaneous understandings and agreements, whether oral or written, pertaining to the subject matter hereof. You may not modify or amend any term or provision of this Agreement without SecurWires’ written consent. Any additional or conflicting terms that may be set forth in a purchase order or other order documentation is and will be void. SECURWIRES MAY MAKE CHANGES TO THIS AGREEMENT FROM TIME TO TIME, AFTER WHICH SECURIWRES WILL REQUIRE YOU TO ACCEPT THE MODIFIED AGREEMENT BEFORE YOU OR YOUR PERSONNEL MAY CONTINUE TO ACCESS AND USE THE SERVICES AND THE SITE. YOU ACKNOWLEDGE AND AGREE THAT YOUR USE OF THE SERVICES OR THE SITE AFTER SECURWIRES POSTS OR OTHERWISE MAKES AVAILABLE A MODIFIED AGREEMENT WILL CONSTITUTE YOUR ACCEPTANCE OF THAT MODIFIED AGREEMENT. SecurWires will not modify any pricing or the scope of Services as set forth in Your Order Form or Proposal without your prior consent, other than as permitted by this Agreement.",
      },
      {
        type: "subheading",
        text: "13.5. Severability",
      },
      {
        type: "paragrapgh",
        text: "If any provision of this Agreement is held invalid or unenforceable by a court of competent jurisdiction, such provision shall be modified to the extent necessary to make such provision valid and enforceable and the remaining provisions of this Agreement shall remain in effect and enforceable in accordance with their terms.",
      },
      {
        type: "subheading",
        text: "13.6. Assignment",
      },
      {
        type: "paragrapgh",
        text: "You may not assign or transfer this Agreement or any rights or obligations hereunder, whether voluntary, by operation of law, or otherwise, without the prior written consent of SecurWires; provided, however, that SecurWires agrees to provide its written consent to the assignment of this Agreement to any successor in interest of You by way of merger, stock purchase, or acquisition of all or substantially all of Your business or assets to which this Agreement relates unless such successor is or will become, in the sole good faith judgment of SecurWires, a competitor of SecurWires. Any assignment made without the prior written consent of SecurWires shall be null and void. SecurWires may assign this Agreement at any time including to any successor in interest by way of merger, stock purchase, or acquisition of all or substantially all of the SecurWires business or assets to which this Agreement relates. SecurWires reserves the right to delegate any or all of its obligations under this Agreement to a SecurWires subsidiary. Subject to the foregoing provisions of this Section, this Agreement shall be binding on and inure to the benefit of the parties’ successors and assigns.",
      },
      {
        type: "subheading",
        text: "13.7. Waiver",
      },
      {
        type: "paragrapgh",
        text: "The failure of either party to exercise any right granted herein or to require any performance of any term of this Agreement or the waiver by either party of any breach of this Agreement by the other party shall not prevent a subsequent exercise or enforcement of, or be deemed a waiver of any subsequent breach of, the same or any other term of this Agreement.",
      },
      {
        type: "subheading",
        text: "13.8. Relationship of the Parties; No Third-Party Beneficiaries",
      },
      {
        type: "paragrapgh",
        text: "Nothing in this Agreement shall constitute or create a joint venture, partnership, or any other similar arrangement between the parties. No party is authorized to act as agent for the other party hereunder except as may be otherwise expressly stated in this Agreement. There are no third-party beneficiaries to this Agreement.",
      },
      {
        type: "subheading",
        text: "13.9. Equitable Remedies",
      },
      {
        type: "paragrapgh",
        text: "You acknowledge that the Services and the Site contain valuable trade secrets and proprietary information, that any actual or threatened breach by You of Section 3.2 or 5.2 will constitute immediate, irreparable harm to SecurWires for which monetary damages alone would be an inadequate remedy and that SecurWires may seek injunctive relief for such breach.",
      },
      {
        type: "subheading",
        text: "13.10. Force Majeure",
      },
      {
        type: "paragrapgh",
        text: "SecurWires shall not be responsible for any failure to perform or delay attributable in whole or in part to any cause beyond SecurWires’ reasonable control, including but not limited to Acts of God (including, without limitation, earthquakes, fires, floods, landslides, tornadoes, hurricanes and severe storms), government actions, war, terrorism, civil disturbance, insurrection, sabotage, labour shortages or disputes, delays due to customs or other requirements imposed by foreign jurisdictions (or any agency or body thereof), shortage of energy or equipment, or Your fault or negligence.",
      },
      {
        type: "subheading",
        text: "13.11. Construction. ",
      },
      {
        type: "paragrapgh",
        text: "The section headings in this Agreement are for convenience only and are not to be used in the interpretation of this Agreement.",
      },
      {
        type: "subheading",
        text: "13.12. Privacy Policy",
      },
      {
        type: "paragrapgh",
        text: "For information regarding SecurWires’ privacy policy and how any data or information that You (or Your employees, contractors or customers) provide will be treated, please read the SecurWires privacy policy located at Privacy Policy which is incorporated herein by reference. By accepting this Agreement, You agree to SecurWires’ use of the data and other information You (or Your employees, contractors or customers) submit through the Site or otherwise provide to SecurWires in accordance with such privacy policy and the terms of this Agreement.",
      },
      {
        type: "subheading",
        text: "PAYMENT GATEWAY TERMS AND CONDITIONS",
      },
      {
        type: "subheading",
        text: "Disclaimer",
      },
      {
        type: "paragraph",
        text: "This Service is being provided in order to facilitate access to our customers to pay charges online to SecurWires Technologies and Services LLP (“SecurWires”) through an electronic and automated collection and remittance service (the “Payment Gateway”) hosted through different Service Providers (the ‘Payment Service Providers’). SecurWires makes no representation of any kind, express or implied, as to the operation of the Payment Gateway other than what is specified for this purpose. The User expressly agrees that his/ her use of the aforesaid online payment Service is entirely at his/her/their own risk and responsibility of the User.",
      },
      {
        type: "subheading",
        text: "Limitation of Liability",
      },
      {
        type: "paragraph",
        text: "1. SecurWires is providing this service simply as a matter of convenience. SecurWires expressly disclaims any claim or liability arising out of the provision of this service. You agree and acknowledge that you shall be solely responsible for your conduct and that SecurWires expressly reserves the right to terminate your rights to use the service at any time it deems fit.\n2. SecurWires, its affiliates or employees shall in no way be liable for any direct, indirect, incidental, special, consequential or exemplary damages, including but not limited to, damages for loss of profits, goodwill, data or any other intangible losses arising out of or in connection with the access to or usage of the Payment Gateway service.\n3. SecurWires assumes no liability whatsoever for any monetary or other damage suffered by you on account of any delay, failure, interruption, or corruption of any data or other information transmitted or any interruption or errors in connection with the use and operation of the Payment Gateway service.\n4. You shall indemnify and hold SecurWires and their respective officers and employees harmless, from any claim or demand, or actions. SecurWires will not be liable for any failures in the external link or for any fraud perpetrated either at the payment gateway and/or at the bank end that could take place during or after the time of you making payment.\n5. You agree, understand and confirm that any personal data including details related to debit card/credit card or Bank accounts submitted by you during the time of making payment is transmitted over the Internet and is susceptible to misuse, theft and/or fraud and that SecurWires has no control over such matters.\n6. Although all reasonable care has been taken towards guarding against unauthorized use of any information transmitted by you, SecurWires does not in any way guarantee that the use of the payment gateway will not result in theft and/or unauthorized use of data over the Internet.",
      },
      {
        type: "subheading",
        text: "Debit/Credit Card, Bank Account Details",
      },
      {
        type: "paragrapgh",
        text: "You may pay charges to SecurWires by using a Debit/Credit Card or through your Internet Banking Account. You submit and agree that the debit/credit card details provided by you to the Payment Gateway for payment transaction processing will be correct and you shall not use a debit/credit card, which is not lawfully owned by you. You agree that when you initiate a payment transaction and/or issue an online payment Instruction and provide your Debit/Credit Card or Bank account details:\n– You warrant that you are fully and lawfully entitled to use the said Debit/Credit Card or Bank Account for such transactions.\n– You are responsible to ensure that all the Debit/Credit Card or Bank Account details provided by you are accurate.\n– You are authorising the debit to the nominated Debit/Credit Card or Bank account for the settlement of bills selected by you along with the applicable fees.\n– You are responsible to ensure that sufficient credit is available on your presented Debit/Credit Card or Bank Account at the time of making the payment to permit the payment of the charge/s selected by you inclusive of the applicable fees (if applicable)\nConvenience fees shall be levied for Online Payments using any payment channel (Credit Card/Debit Card/Net Banking/Wallets & Cash Cards). Convenience fee can also be referred to as Internet handling fee. Convenience fee can be either a flat fee (Net Banking) or a percentage (Card Gateway & Wallets & Cash Cards) of the amount that you pay depending on the payment mode selected.",
      },
      {
        type: "subheading",
        text: "Refund / Transaction Cancellation",
      },
      {
        type: "paragraph",
        text: "In the event of a refund of the amount to the customer for any reason, the amount will be refunded through Gateway or NEFT process only and no cash refunds will be made.\nDo not attempt your transaction second time if you have already attempted, please check your amount is debited from your bank account, if amount is debited and not updated in SecurWires website, then please mail us all the details on our mail ID info@securwires.com\nBy proceeding ahead with the payment process you expressly agree and provide your consent to the Terms and Conditions as mentioned above.\nThis Agreement and Terms and Conditions are last updated on 10 Nov 2020",
      },
    ],
  },
];

/* MAIN COMPONENT */
export default function TermsOfUse() {
  return (
    <div className="lg-page">
      {/* HERO */}
      <section className="lg-hero">
        <div className="lg-hero__glow" aria-hidden="true" />

        <div className="container lg-hero__inner">
          <span className="lg-hero__tag">Legal</span>

          <h1 className="lg-hero__heading">
            Legal &amp; <em className="lg-hero__heading--accent">Policies</em>
          </h1>

          <p className="lg-hero__sub">
            Our commitment to transparency, data protection, and responsible
            operations. This page contains our Disclaimer, Privacy Policy,
            Cookie Policy, and Terms &amp; Conditions.
          </p>

          <div className="lg-hero__rule" aria-hidden="true">
            <span className="lg-hero__rule-dot" />
            <span className="lg-hero__rule-line" />
            <span className="lg-hero__rule-dot" />
          </div>

          <div className="lg-hero__meta">
            <span className="lg-hero__meta-item">
              <span className="lg-hero__meta-label">Company</span>
              {COMPANY.name}
            </span>
            <span className="lg-hero__meta-divider" aria-hidden="true" />
            <span className="lg-hero__meta-item">
              <span className="lg-hero__meta-label">Last updated</span>
              {LAST_UPDATED}
            </span>
            <span className="lg-hero__meta-divider" aria-hidden="true" />
            <span className="lg-hero__meta-item">
              <span className="lg-hero__meta-label">Contact</span>
              <a
                href={`mailto:${COMPANY.email}`}
                className="lg-hero__meta-link"
              >
                {COMPANY.email}
              </a>
            </span>
          </div>
        </div>

        <div className="lg-hero__scrim" aria-hidden="true" />
      </section>

      {/* POLICY SECTIONS */}
      <div className="lg-body container">
        {POLICIES.map((policy, pi) => {
          const contentBlocks = Array.isArray(policy.body) ? policy.body : [];

          return (
            <section
              key={pi}
              className={`lg-section${pi < POLICIES.length - 1 ? " lg-section--bordered" : ""}`}
            >
              <span className="section-label">{policy.label}</span>
              <h2 className="lg-section__title">{policy.title}</h2>
              <div className="lg-section__rule" aria-hidden="true" />

              {/* Just the plain body container */}
              <div className="lg-section__body">
                {contentBlocks.map((block, i) => {
                  if (block.type === "subheading") {
                    return (
                      <h3 key={i} className="lg-subheading">
                        {block.text}
                      </h3>
                    );
                  }

                  return (
                    <p key={i} className="lg-para">
                      {block.text}
                    </p>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Bottom contact strip */}
        <div className="lg-contact">
          <div className="lg-contact__text">
            <p className="lg-contact__heading">Questions about our policies?</p>
            <p className="lg-contact__sub">
              Contact our legal team at{" "}
              <a href={`mailto:${COMPANY.email}`} className="lg-contact__link">
                {COMPANY.email}
              </a>
            </p>
          </div>
          <p className="lg-contact__address">{COMPANY.address}</p>
        </div>
      </div>
    </div>
  );
}
