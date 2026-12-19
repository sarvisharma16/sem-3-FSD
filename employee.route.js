import express from "express";
const router = express.Router();
import {getemployee} from "../controllers/employee.controller.js";

router.get("/employee", getemployee);
router.post("/employee", createEmployee);
router.get("/employee/:id", getEmployeeById);
router.put("/employee/:id", updateEmployee);
router.delete("/employee/:id", deleteEmployee);