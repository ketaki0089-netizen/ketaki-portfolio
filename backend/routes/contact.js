const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');
const mongoose = require('mongoose');

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, company, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.'
      });
    }

    // Save to MongoDB if connected
    if (mongoose.connection.readyState === 1) {
      await Contact.create({ name, email, company, message });
    }

    // Send email notification if configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO || 'ketaki0089@gmail.com',
        subject: `New message from ${name} — Portfolio Contact`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f5f3ee;border-radius:12px;">
            <h2 style="color:#e84b2a;font-size:24px;margin:0 0 8px;">New Portfolio Message</h2>
            <hr style="border:none;border-top:1px solid #ddd;margin:16px 0;" />
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
            <p><strong>Message:</strong></p>
            <p style="background:#fff;padding:16px;border-radius:8px;border-left:4px solid #e84b2a;">${message.replace(/\n/g,'<br>')}</p>
            <p style="color:#999;font-size:12px;margin-top:16px;">Sent via ketakiubale.dev portfolio contact form</p>
          </div>
        `
      });

      // Auto-reply to sender
      await transporter.sendMail({
        from: `"Ketaki Ubale" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Thanks for reaching out, ${name.split(' ')[0]}!`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0a0a0f;color:#f5f3ee;border-radius:12px;">
            <h2 style="color:#e84b2a;">Thanks for reaching out!</h2>
            <p>Hi ${name.split(' ')[0]},</p>
            <p>I've received your message and will get back to you within 24–48 hours.</p>
            <p style="color:#888;">Your message: <em>"${message.substring(0, 100)}${message.length > 100 ? '…' : ''}"</em></p>
            <p>— Ketaki Ubale<br/><span style="color:#e84b2a;">Senior Full Stack Developer</span></p>
          </div>
        `
      });
    }

    res.status(201).json({
      success: true,
      message: 'Message received! Ketaki will get back to you soon.'
    });

  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    });
  }
});

module.exports = router;
