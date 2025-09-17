
const functions = require("firebase-functions");
const admin = require("firebase-admin");

try {
  admin.initializeApp();
} catch (e) {
  // To prevent re-initializing the app in a hot-reload environment
  console.log("Firebase admin already initialized.");
}

exports.sendEmailReport = functions.https.onCall(async (data, context) => {
  // 1. Authentication Check: Ensure the user is logged in.
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "You must be logged in to send a report."
    );
  }

  const { email, personalMessage, result, assessmentType, guidance } = data;
  if (!email || !personalMessage || !result || !assessmentType || !guidance) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing required fields."
    );
  }

  // 2. Authorization Check (Optional but Recommended): Ensure the user is sending the report to their own email.
  if (context.auth.token.email !== email) {
      // You might want to allow sending to other emails, but this is a good security practice.
      // For now, we will log a warning. In a stricter application, you could throw an error.
      console.warn(`Authenticated user (${context.auth.token.email}) is sending a report to a different email (${email}).`);
  }

  // In a real application, you would use a service like Nodemailer to send an email.
  console.log("--- New Email Report ---");
  console.log(`To: ${email}`);
  console.log(`From: ${context.auth.token.email} (Authenticated User)`);
  console.log(`Message: ${personalMessage}`);
  console.log("Result:", result);
  console.log("Assessment Type:", assessmentType);
  console.log("Guidance:", guidance);
  console.log("--- End of Report ---");

  // You can add your email sending logic here.

  return { success: true, message: "Report sent successfully!" };
});
