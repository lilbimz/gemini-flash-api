import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apikey: process.env.GEMINI_API_KEY});


const GEMINI_MODEL = "gemini-2.5-flash";
app.use(express.json());

const PORT = 3000;
app.listen(PORT, () => console.log(`Server listening on  http://localhost:${PORT}`));