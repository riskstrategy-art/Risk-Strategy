
const functions = require("firebase-functions");
const admin = require("firebase-admin");

try {
  admin.initializeApp();
} catch (e) {
  console.log("Firebase admin already initialized.");
}

exports.loadProgress = functions.https.onCall(async (data, context) => {
  // 1. Authentication Check: Ensure the user is logged in.
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "You must be logged in to load your progress."
    );
  }

  const { assessmentType } = data;
  if (!assessmentType) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing required field (assessmentType)."
    );
  }

  // 2. Use the authenticated user'''s UID to fetch the correct document.
  const userId = context.auth.uid;

  try {
    // The path now directly uses the authenticated user'''s ID.
    const doc = await admin
      .firestore()
      .collection("progress") // Simplified collection name
      .doc(userId)
      .get();

    if (!doc.exists) {
      console.log(`No progress found for user ${userId}.`);
      return { progress: null };
    }

    const allProgress = doc.data();
    // Return only the progress for the requested assessment type.
    const progress = allProgress[assessmentType] || null;

    return { progress };

  } catch (error) {
    console.error("Error loading progress for user:", userId, error);
    throw new functions.https.HttpsError(
      "internal",
      "An error occurred while loading your progress."
    );
  }
});
