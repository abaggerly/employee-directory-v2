import express from "express";
const app = express();
export default app;
app.use(express.json());
import employees from "#db/employees";

import employeesRoutes from "./api/employees.js";

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

app.route("/employees/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

app.route("/employees/:id").get((req, res) => {
  const { id } = req.params;

  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

app.use("/employees", employeesRoutes);

app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong");
});