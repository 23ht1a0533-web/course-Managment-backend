const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send email function
exports.sendEmail = async (
  to,
  subject,
  message
) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,

      to: to,

      subject: subject,

      text: message,
    };

    const result =
      await transporter.sendMail(
        mailOptions
      );

    console.log(
      "Email sent successfully"
    );

    console.log(
      `Message ID: ${result.messageId}`
    );

    return {
      success: true,
      message: "Email sent successfully",
      result,
    };
  } catch (error) {
    console.log(
      "Email sending failed"
    );

    console.log(error.message);

    return {
      success: false,
      message: error.message,
    };
  }
};

// Send welcome email
exports.sendWelcomeEmail =
  async (email, name) => {
    const subject =
      "Welcome to Course Management System";

    const message = `
Hello ${name},

Welcome to our Course Management System.

Your account has been created successfully.

Thank you.
`;

    return await exports.sendEmail(
      email,
      subject,
      message
    );
  };

// Send course enrollment email
exports.sendEnrollmentEmail =
  async (
    email,
    courseName
  ) => {
    const subject =
      "Course Enrollment Successful";

    const message = `
Congratulations!

You have successfully enrolled in:

${courseName}

Happy Learning!
`;

    return await exports.sendEmail(
      email,
      subject,
      message
    );
  };

// Send assignment notification
exports.sendAssignmentEmail =
  async (
    email,
    assignmentName
  ) => {
    const subject =
      "New Assignment Added";

    const message = `
A new assignment has been added.

Assignment Name:

${assignmentName}

Please complete it before the due date.
`;

    return await exports.sendEmail(
      email,
      subject,
      message
    );
  };