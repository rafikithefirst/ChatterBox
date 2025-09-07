import { scheduleCron } from "../utils/scheduleCron.js";
import User from "../models/User.js";
import { sendMail } from "../utils/sendEmail.js";

export const startMotivationJob = () => {
  // Runs every Monday at 9 AM
  scheduleCron("0 9 * * 1", async () => {
    console.log("Cron job: Sending weekly motivation emails to all users...");

    try {
      // Find all registered users
      const users = await User.find();

      for (const user of users) {
        const mailObj = {
          mailFrom: `ChatterBox <${process.env.EMAIL_USER}>`,
          mailTo: user.email,
          subject: "✨ Wishing You a Creative Week on ChatterBox ✨",
          body: `
            <h2>Hello ${user.name},</h2>
            <p>We hope this week brings you inspiration, creativity, and exciting stories to share ✍️.</p>
            <p>Remember, your words have power — make this week a meaningful one on <strong>ChatterBox</strong> 📚.</p>
            <br/>
            <small>Keep creating, keep inspiring 💙</small>
          `,
        };

        await sendMail(mailObj);
      }

      console.log(`Motivation emails sent to ${users.length} users`);
    } catch (error) {
      console.error("Error in motivation job:", error.message);
    }
  });
};
