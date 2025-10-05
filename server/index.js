// server/index.js
import express from "express";
import dotenv from "dotenv";
import { OpenAI } from "openai";

dotenv.config();

const app = express();

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Methods',
    'OPTIONS, GET, POST, PUT, PATCH, DELETE'
  );
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/test", (req, res) => {
  console.log("Received request at /");
  res.send("Hello from the backend!");
});

app.post("/api/suggestion", async (req, res) => {
  console.log("Received request at /api/suggestion with body:", req.body);
  if (!req.body || !req.body.message) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const userMessage = req.body.message;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10-second timeout
  try {
    const data = {
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
      max_tokens: 150,
      stream: true, // enable streaming
    };


    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify(data),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenAI API Error:", errorText);
      return res.status(500).json({ error: "Failed to fetch suggestion" });
    }

    // Stream processing
    const decoder = new TextDecoder("utf-8");
    const reader = response.body.getReader();
    let fullContent = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n").filter((line) => line.trim() !== "");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const dataStr = line.replace("data: ", "");

          if (dataStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(dataStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullContent += content;
            }
          } catch (err) {
            console.error("Failed to parse stream chunk", err);
          }
        }
      }
    }

    console.log("Full response content:", fullContent);
    return res.status(200).json({ suggestion: fullContent });

  } catch (error) {
    if (error.name === 'AbortError') {
      console.error("Request timed out");
      return res.status(504).json({ error: "Request to OpenAI timed out" });
    }

    console.error("Error calling OpenAI:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/submit-form", (req, res) => {
  console.log("Received form submission with body:", req.body);
  const { personalInfo, familyInfo, situationInfo } = req.body;
  // Basic validation
  if (!personalInfo || !familyInfo || !situationInfo) {
    return res.status(400).json({ error: "Missing one or more required sections: personalInfo, familyInfo, situationInfo" });
  }

  const {
    name,
    nationalId,
    dob,
    gender,
    address,
    city,
    state,
    country,
    phone,
    email
  } = personalInfo;

  const {
    maritalStatus,
    dependents,
    employmentStatus,
    monthlyIncome,
    housingStatus
  } = familyInfo;

  const {
    currentFinancialSituation,
    employmentCircumstances,
    reasonForApplying
  } = situationInfo;

  return res.status(200).json({
    success: true,
    message: "Form submitted successfully",
    data: {
      personalInfo,
      familyInfo,
      situationInfo
    }
  });
});


const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});