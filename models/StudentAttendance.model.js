const { Schema, model } = require("mongoose");

const studentAttendanceSchema = new Schema({
  adminAttendanceId: {
    type: Schema.Types.ObjectId,
    ref: "AdminAttendance",
  },
  createdAt: Date,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const StudentAttendance = model("StudentAttendance", studentAttendanceSchema);
module.exports = StudentAttendance;
