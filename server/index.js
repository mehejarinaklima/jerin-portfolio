const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001; // used 5001 here

app.use(cors());
app.use(express.json());

const projects = [
 {
   id: 1,
   title: "Portfolio Website",
   description: "A personal portfolio built with React and Express.",
   tech: ["React", "Express", "CSS"],
   github: "https://github.com/yourusername/portfolio",
   demo: "https://your-demo-link.com"
 },
 {
   id: 2,
   title: "Weather App",
   description: "A simple weather application using API integration.",
   tech: ["React", "API", "JavaScript"],
   github: "https://github.com/yourusername/weather-app",
   demo: "https://your-weather-demo.com"
 }
];

app.get("/", (req, res) => {
 res.send("Portfolio API is running");
});

app.get("/projects", (req, res) => {
 res.json(projects); //here json because the const projects is a javascript object array which need to convert in json
});

app.post("/contact", (req, res) => {
 const { name, email, message } = req.body;

 if (!name || !email || !message) {
   return res.status(400).json({ error: "All fields are required" });
 }

 console.log("Contact form submitted:", { name, email, message });

 res.json({ message: "Message received successfully" });
});

app.listen(PORT, () => {
 console.log(`Server running on http://localhost:${PORT}`);
});
