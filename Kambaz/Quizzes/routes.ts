import QuizzesDao from "./dao";
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const findQuizzesForCourse = async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    const currentUser = req.session["currentUser"];
    const isFaculty =
      currentUser && (currentUser.role === "FACULTY" || currentUser.role === "ADMIN");
    if (!isFaculty) {
      res.json(quizzes.filter((q) => q.published));
      return;
    }
    res.json(quizzes);
  };
  const createQuizForCourse = async (req, res) => {
    const quiz = await dao.createQuiz({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(quiz);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    const { quizId } = req.params;
    const { _id, ...updates } = req.body;
    await dao.updateQuiz(quizId, updates);
    res.json(await dao.findQuizById(quizId));
  };
  const deleteQuiz = async (req, res) => {
    res.json(await dao.deleteQuiz(req.params.quizId));
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
}