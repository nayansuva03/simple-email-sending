import nodemailer from "nodemailer";

// 1. Create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com", // Replace with your provider's SMTP server
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: "nayan.suva.ahir.0369@gmail.com",
    pass: "heyn tbhk ocvj bshy", // Use an App Password, NOT your main password
  },
});

// 2. Define the email configuration
const sendEmail = async (recipient, subject, htmlContent) => {
  try {
    const mailOptions = {
      from: '"Nayan Suva" nayan.suva.ahir.0369@gmail.com',
      to: recipient,
      subject: subject,
      html: htmlContent, // Supports HTML tags and full emojis 🚀
    };

    // 3. Send the email using async/await
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email successfully sent: ${info.messageId}`);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

// Execute the function
sendEmail(
  "pathlessnyn@gmail.com",
  "Hello from Node.js ES6!",
  "<h1>It works!</h1><p>Sent via Nodemailer.</p>",
);
