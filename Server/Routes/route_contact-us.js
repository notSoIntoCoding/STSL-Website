import express from 'express';
import send_email_contactUs from '../Controllers/controller_contactus.js';

const router = express.Router();

router.post('/about/contact-us', send_email_contactUs);

export default router