
const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.loadProgress = functions.https.onCall(async (data, context) => {
  const { userId, assessmentType } = data;
  if (!userId || !assessmentType) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing required fields."
    );
  }

  try {
    const doc = await admin
      .firestore()
      .collection("assessments")
      .doc(userId)
      .collection(assessmentType)
      .doc("progress")
      .get();

    if (!doc.exists) {
      return { progress: null };
    }

    return { progress: doc.data() };
  } catch (error) {
    console.error("Error loading progress:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to load progress."
    );
  }
});
