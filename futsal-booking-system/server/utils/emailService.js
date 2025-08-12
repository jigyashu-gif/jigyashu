import nodemailer from 'nodemailer';

// Create transporter using SMTP
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

export const sendBookingConfirmation = async (userEmail, userName, bookingDetails) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"Futsal Booking System" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: 'Booking Confirmation - Futsal Court Reserved',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c5530;">Booking Confirmation</h2>
          <p>Dear ${userName},</p>
          <p>Your futsal court booking has been confirmed! Here are the details:</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #2c5530;">Booking Details</h3>
            <p><strong>Court:</strong> ${bookingDetails.groundName}</p>
            <p><strong>Location:</strong> ${bookingDetails.groundLocation}</p>
            <p><strong>Date:</strong> ${bookingDetails.date}</p>
            <p><strong>Time:</strong> ${bookingDetails.startTime} - ${bookingDetails.endTime}</p>
            <p><strong>Total Amount:</strong> $${bookingDetails.totalAmount}</p>
            <p><strong>Booking ID:</strong> #${bookingDetails.bookingId}</p>
          </div>
          
          <h3 style="color: #2c5530;">Important Notes:</h3>
          <ul>
            <li>Please arrive 10 minutes before your scheduled time</li>
            <li>Bring appropriate futsal shoes and equipment</li>
            <li>Contact us if you need to cancel or reschedule</li>
          </ul>
          
          <p>Thank you for choosing our futsal booking system!</p>
          <p>Best regards,<br>Futsal Booking Team</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

export const sendBookingCancellation = async (userEmail, userName, bookingDetails) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"Futsal Booking System" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: 'Booking Cancelled - Futsal Court Reservation',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #dc3545;">Booking Cancelled</h2>
          <p>Dear ${userName},</p>
          <p>Your futsal court booking has been cancelled. Here are the details:</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #dc3545;">Cancelled Booking Details</h3>
            <p><strong>Court:</strong> ${bookingDetails.groundName}</p>
            <p><strong>Date:</strong> ${bookingDetails.date}</p>
            <p><strong>Time:</strong> ${bookingDetails.startTime} - ${bookingDetails.endTime}</p>
            <p><strong>Booking ID:</strong> #${bookingDetails.bookingId}</p>
          </div>
          
          <p>If you have any questions or would like to make a new booking, please contact us.</p>
          
          <p>Best regards,<br>Futsal Booking Team</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};
