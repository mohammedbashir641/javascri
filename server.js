const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 8000;

let projectData = [];

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public"));

// GET all weather records
app.get("/all", (req, res) => {
  res.send(projectData);
});

// POST - add new record
app.post("/add", (req, res) => {
  const newEntry = {
    id: Date.now(),
    ...req.body,
  };
  projectData.push(newEntry);
  res.send(newEntry);
});

// PUT - replace a record
app.put("/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = projectData.findIndex((entry) => entry.id === id);
  if (index !== -1) {
    projectData[index] = { id, ...req.body };
    res.send(projectData[index]);
  } else {
    res.status(404).send({ message: "Not found" });
  }
});

// PATCH - partially update
app.patch("/patch/:id", (req, res) => {
  const id = Number(req.params.id);
  const entry = projectData.find((item) => item.id === id);
  if (entry) {
    Object.assign(entry, req.body);
    res.send(entry);
  } else {
    res.status(404).send({ message: "Not found" });
  }
});

// DELETE
app.delete("/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  projectData = projectData.filter((item) => item.id !== id);
  res.send({ message: "Deleted successfully" });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
