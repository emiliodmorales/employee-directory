import employees from "#db/employees";
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

export default app;
