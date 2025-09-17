
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.saveProgress = functions.https.onCall(async (data, context) => {
  const { userId, assessmentType, progress } = data;
  if (!userId || !assessmentType || !progress) {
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
      .set(progress);
    return { success: true };
  } catch (error) {
    console.error("Error saving progress:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to save progress."
    );
  }
});
