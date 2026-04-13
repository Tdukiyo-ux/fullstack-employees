import express from "express";
import {
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} from "#db/queries/employees";

const router = express.Router();
export default router;

router.get("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});

router.get("/employees", async (req, res, next) => {
  try {
    const employees = await getEmployees();
    res.json(employees);
  } catch (err) {
    next(err);
  }
});

router.post("/employees", async (req, res, next) => {
  try {
    const { name, birthday, salary } = req.body;
    if (!req.body) return res.status(400).send("Request body is required.");
    if (!name || !birthday || !salary) {
      return res.status(400).send("Missing required field.");
    }
    const employee = await createEmployee({ name, birthday, salary });
    res.status(201).json(employee);
  } catch (err) {
    next(err);
  }
});

router.get("/employees/:id", async (req, res, next) => {
  try {
    const employee = await getEmployee(req.params.id);
    if (!employee) return res.status(404).send("Employee not found.");
    res.json(employee);
  } catch (err) {
    next(err);
  }
});

router.delete("/employees/:id", async (req, res, next) => {
  try {
    const employee = await deleteEmployee(req.params.id);
    if (!employee) return res.status(404).send("Employee not found.");
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

router.put("/employees/:id", async (req, res, next) => {
  try {
    const { name, birthday, salary } = req.body;
    if (!req.body) return res.status(400).send("Request body is required.");
    if (!name || !birthday || !salary) {
      return res.status(400).send("Missing required field.");
    }
    const employee = await updateEmployee({
      id: req.params.id,
      name,
      birthday,
      salary,
    });
    if (!employee) return res.status(404).send("Employee not found.");
    res.json(employee);
  } catch (err) {
    next(err);
  }
});