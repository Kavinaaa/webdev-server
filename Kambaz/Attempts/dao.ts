import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function AttemptsDao() {
  function findAttemptsForUserAndQuiz(user, quiz) {
    return model.find({ user, quiz }).sort({ submittedAt: -1 });
  }
  function findAttemptsForUserAndCourse(user, course) {
    return model.find({ user, course }).sort({ submittedAt: -1 });
  }
  function createAttempt(attempt) {
    return model.create({ ...attempt, _id: uuidv4() });
  }
  return { findAttemptsForUserAndQuiz, findAttemptsForUserAndCourse, createAttempt };
}
