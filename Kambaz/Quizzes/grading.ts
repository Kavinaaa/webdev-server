export const isCorrect = (q, a) => {
  if (a === undefined || a === null) return false;
  if (q.type === "MULTIPLE_CHOICE") return q.choices.some((c) => c.correct && c._id === a);
  if (q.type === "TRUE_FALSE") return a === q.correctTrueFalse;
  const typed = String(a).trim().toLowerCase();
  return typed !== "" && q.possibleAnswers.some((p) => p.trim().toLowerCase() === typed);
};

export const scoreQuiz = (quiz, answers) =>
  quiz.questions.reduce((sum, q) => sum + (isCorrect(q, answers[q._id]) ? q.points : 0), 0);
