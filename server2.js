const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // serve html

let storyLines = [];
let currentIndex = 0;

// Save story
app.post("/save-story", (req, res) => {
    storyLines = req.body.lines;
    currentIndex = 0;
    res.json({ message: "Story saved!" });
});

// Get next line
app.get("/next", (req, res) => {
    if (currentIndex < storyLines.length) {
        const line = storyLines[currentIndex];
        currentIndex++;
        res.json({ line });
    } else {
        res.json({ line: "The End 🏁" });
    }
});

// Exit story
app.get("/exit", (req, res) => {
    currentIndex = 0;
    res.json({ line: "Story exited ❌" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
}); 