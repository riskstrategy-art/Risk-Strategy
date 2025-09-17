
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.clearProgress = functions.https.onCall(async (data, context) => {
  const { userId, assessmentType } = data;
  if (!userId || !assessmentType) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing required fields."
    );
  }

  try {
    await admin
      .firestore()
      .collection("assessments")
      .doc(userId)
      .collection(assessmentType)
      .doc("progress")
      .delete();
    return { success: true };
  } catch (error) {
    console.error("Error clearing progress:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to clear progress."
    );
  }
});
