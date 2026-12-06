import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const resolveUserId = (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      uid = currentUser._id;
    }
    return uid;
  };
  const findEnrollmentsForUser = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    const enrollments = await dao.findEnrollmentsForUser(uid);
    res.json(enrollments);
  };
  const enrollUserInCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    await dao.enrollUserInCourse(uid, req.params.cid);
    res.sendStatus(200);
  };
  const unenrollUserFromCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    await dao.unenrollUserFromCourse(uid, req.params.cid);
    res.sendStatus(200);
  };
  app.get("/api/users/:uid/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
}
