import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
import { scoreQuiz } from "../Quizzes/grading";
export default function AttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();

  const requireUser = (req, res) => {
    const user = req.session["currentUser"];
    if (!user) {
      res.sendStatus(401);
      return null;
    }
    return user;
  };

  const findLatestAttempt = async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const attempts = await dao.findAttemptsForUserAndQuiz(user._id, req.params.quizId);
    res.json({ count: attempts.length, latest: attempts[0] ?? null });
  };

  const submitAttempt = async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    const attempts = await dao.findAttemptsForUserAndQuiz(user._id, quiz._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (attempts.length >= allowed) {
      res.status(403).json({ message: "No attempts left" });
      return;
    }
    const answers = req.body.answers ?? {};
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      user: user._id,
      course: quiz.course,
      answers,
      score: scoreQuiz(quiz, answers),
      attemptNumber: attempts.length + 1,
    });
    res.json(attempt);
  };

  const findLatestScoresForCourse = async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const attempts = await dao.findAttemptsForUserAndCourse(user._id, req.params.courseId);
    const scores = {};
    for (const a of attempts) {
      if (!(a.quiz in scores)) scores[a.quiz] = a.score;
    }
    res.json(scores);
  };

  app.get("/api/quizzes/:quizId/attempts/latest", findLatestAttempt);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/courses/:courseId/quiz-attempts/latest", findLatestScoresForCourse);
}
