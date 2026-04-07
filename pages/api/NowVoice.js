// project1/pages/api/NowVoice.js
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { email, plan, amount } = req.body;

    // Configure nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your-email@gmail.com",      // Replace with your Gmail
        pass: "your-app-password",         // Use Gmail App Password
      },
    });

    const mailOptions = {
      from: "your-email@gmail.com",
      to: email,
      subject: `Invoice for ${plan} Plan`,
      text: `Thank you for purchasing the ${plan} plan. Amount paid: ₹${amount}.`,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: "Invoice sent successfully!" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to send invoice" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}