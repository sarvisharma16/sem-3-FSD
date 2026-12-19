import mongoose from "mongoose";
const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
  },
  position: {
    type: String,
    required: [true, "Position is required"],
  },
  department: {
    type: String,
    required: [true, "Department is required"],
  },
  salary: {
    type: Number,
    required: [true, "Salary is required"],
    min: [0, "Salary must be a positive number"],
    },
},
{
    timestamps: true

},
);
const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;