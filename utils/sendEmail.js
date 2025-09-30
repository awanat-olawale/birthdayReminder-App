const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendEmail(to, username) {
  const msg = {
    to,
    from: process.env.SENDER_EMAIL,
    subject: "Happy Birthday",
    html: `<h2>Happy Birthday, ${username}! </h2>
           <p>Wishing you long life and prosperity on your special day.</p>`
  };

  try {
    await sgMail.send(msg);
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error(error);
  }
}

module.exports = sendEmail;
