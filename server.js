const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config(); // <--- Add this
const express = require("express");
const cors = require("cors");
const { HfInference } = require("@huggingface/inference");

const app = express();
app.use(cors());
app.use(express.json());

const hf = new HfInference("YOUR_HF_API_KEY_HERE");

// AI CHAT ENDPOINT
app.post("/api/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const response = await hf.textGeneration({
            model: "mistralai/Mistral-7B-Instruct-v0.2",
            inputs: `User: ${userMessage}\nAssistant:`,
            parameters: { 
                max_new_tokens: 200,
                temperature: 0.8
            }
        });

        res.json({ reply: response.generated_text });
    } catch (error) {
        res.json({ reply: "Sonia: Something went wrong 😭" });
    }
});

// START SERVER
app.listen(3000, () => console.log("Sonia AI Backend running on port 3000"));
