
const functions = require("firebase-functions");
const admin = require("firebase-admin");

try {
  admin.initializeApp();
} catch (e) {
  console.log("Firebase admin already initialized.");
}

exports.saveProgress = functions.https.onCall(async (data, context) => {
  // 1. Authentication Check: Ensure the user is logged in.
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "You must be logged in to save your progress."
    );
  }

  const { assessmentType, progress } = data;
  if (!assessmentType || !progress) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing required fields (assessmentType, progress)."
    );
  }

  // 2. Use the authenticated user'''s UID as the document ID.
  const userId = context.auth.uid;

  try {
    // The path now directly uses the authenticated user'''s ID.
    await admin
      .firestore()
      .collection("progress") // Simplified collection name
      .doc(userId)
      .set({
        [assessmentType]: progress, // Store progress under a key for the assessment type
        lastUpdated: admin.firestore.FieldValue.serverTimestamp(), // Track when it was last updated
      }, { merge: true }); // Use merge to avoid overwriting other assessment types

    return { success: true, message: "Progress saved successfully." };

  } catch (error) {
    console.error("Error saving progress for user:", userId, error);
    throw new functions.https.HttpsError(
      "internal",
      "An error occurred while saving your progress."
    );
  }
});
