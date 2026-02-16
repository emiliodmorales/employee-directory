import employees from "#db/employees";
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees", (req, res) => {
  res.send(employees);
});

app.get("/employees/random", (req, res) => {
  const random = Math.floor(Math.random() * employees.length);
  const employee = employees[random];
  res.send(employee);
});

app.get("/employees/:id", (req, res) => {
  const { id } = req.params;
  const employee = employees.find((e) => e.id === +id);

  if (employee) res.send(employee);
  else res.sendStatus(404);
});

export default app;
