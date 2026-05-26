const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// sample project data
const projects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description: "Full stack portfolio website built with React and Express backend."
  },
  {
    id: 2,
    title: "Blog Platform",
    description: "Blog website where users can view posts and interact with content."
  },
  {
    id: 3,
    title: "DNA Mutation Classifier",
    description: "Machine learning project for predicting DNA mutation patterns."
  },
  {
    id: 4,
    title: "Task Manager App",
    description: "Task management application to add, update and track daily tasks."
  },
  {
    id: 5,
    title: "Weather App",
    description: "Web app that displays live weather information using API integration."
  }
];

// GET projects
app.get("/projects", (req, res) => {
  res.json(projects);
});

// POST contact form
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("Contact Form Data:");
  console.log(name, email, message);

  res.json({ message: "Message received successfully!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});