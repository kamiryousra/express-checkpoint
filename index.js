const express = require("express");

const app = express();

// Middleware: check working hours
const workingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6
  const hour = now.getHours();

  const isWorkingDay = day >= 1 && day <= 5; // Monday to Friday
  const isWorkingHour = hour >= 9 && hour < 17; // 9h–17h

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.send(
      "<h1>Sorry, the website is available only during working hours (Mon–Fri, 9:00–17:00).</h1>"
    );
  }
};

app.use(workingHours); // Apply middleware to all routes

app.use(express.static("public")); // To serve HTML/CSS files

// Routes
app.get("/", (req, res) => {
  res.sendFile("home.html", { root: "./public" });
});

app.get("/services", (req, res) => {
  res.sendFile("services.html", { root: "./public" });
});

app.get("/contact", (req, res) => {
  res.sendFile("contact.html", { root: "./public" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
