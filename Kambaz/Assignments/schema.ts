import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema({
  _id: String,
  title: String,
  description: String,
  course: String,
  points: Number,
  dueDate: String,
  availableFromDate: String,
  availableUntilDate: String,
},
{ collection: "assignments", strict: false });
export default assignmentSchema;
