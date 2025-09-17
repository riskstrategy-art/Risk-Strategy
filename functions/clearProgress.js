
const functions = require("firebase-functions");
const admin = require("firebase-admin");

try {
  admin.initializeApp();
} catch (e) {
  console.log("Firebase admin already initialized.");
}

exports.clearProgress = functions.https.onCall(async (data, context) => {
  // 1. Authentication Check: Ensure the user is logged in.
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "You must be logged in to clear your progress."
    );
  }

  const { assessmentType } = data;
  if (!assessmentType) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing required field (assessmentType)."
    );
  }

  // 2. Use the authenticated user'''s UID to locate the document.
  const userId = context.auth.uid;

  try {
    // We will update the document to remove the specific assessmentType field.
    // This is safer than deleting the entire document, which could contain
    // progress for other assessments.
    const docRef = admin.firestore().collection("progress").doc(userId);
    
    await docRef.update({
      [assessmentType]: admin.firestore.FieldValue.delete(),
    });

    return { success: true, message: `Progress for ${assessmentType} cleared.` };

  } catch (error) {
    console.error("Error clearing progress for user:", userId, error);
    // If the error is that the document or field doesn'''t exist, we can consider it a success.
    if (error.code === 5) { // 5 = NOT_FOUND, which can happen if the doc or field is already gone.
        return { success: true, message: "Progress was already clear."};
    }
    throw new functions.https.HttpsError(
      "internal",
      "An error occurred while clearing your progress."
    );
  }
});
