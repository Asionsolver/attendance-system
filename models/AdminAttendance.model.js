/**
AdminAttendance
CreatedAt: DateTime
Status
Time Limit

*/

const { model, Schema } = require("mongoose");

const adminAttendanceSchema = new Schema({
  status: String,
  timeLimit: Number,
  createdAt: Date,
});

const AdminAttendance = model("AdminAttendance", adminAttendanceSchema);

module.exports = AdminAttendance;
