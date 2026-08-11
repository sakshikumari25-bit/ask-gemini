const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


// Middleware

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// Gemini AI

const ai = new GoogleGenAI({

  apiKey: process.env.GEMINI_API_KEY,

});


// API Route

app.post("/ask", async (req, res) => {

  try {

    const { question } = req.body;


    if (!question) {

      return res.status(400).json({

        answer: "Please enter a question.",

      });

    }


    const response = await ai.models.generateContent({

      model: "gemini-2.5-flash",

      contents: question,

    });


    res.json({

      answer: response.text,

    });


  } catch (error) {


    console.error(error);


    res.status(500).json({

      answer: "Something went wrong.",

    });


  }

});


// Start Server

app.listen(PORT, () => {

  console.log(`Server is running on http://localhost:${PORT}`);

});