const express = require("express");
const fetch = require("node-fetch");
const app = express();

const PORT = process.env.PORT || 3000;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

app.use(express.json());

// Health check route
app.get("/", (req, res) => res.send("Backend is running!"));

// Roblox endpoint
app.post("/query", async (req, res) => {
  try {
    const query = req.body.query;
    const response = await fetch("https://api.groq.ai/v1/query", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query })
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
