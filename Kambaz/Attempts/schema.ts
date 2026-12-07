import mongoose from "mongoose";
const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    course: String,
    answers: { type: mongoose.Schema.Types.Mixed, default: {} },
    score: Number,
    attemptNumber: Number,
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "quizAttempts" }
);
export default attemptSchema;
