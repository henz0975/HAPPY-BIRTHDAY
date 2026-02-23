const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/random-wish", (req, res) => {
  const wishes = [
    "🎂 May this year bring success and happiness!",
    "🌟 Keep shining and believing in yourself!",
    "💖 You are stronger than you think!",
    "✨ Big dreams, big future, big wins!",
    "🎉 Your best chapter starts now!"
  ];

  const random = wishes[Math.floor(Math.random() * wishes.length)];
  res.json({ message: random });
});

app.listen(8080, () => {
  console.log("🎉 Running at http://localhost:8080");
});