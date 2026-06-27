import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const portfolioContext = `
You are Sanjana Singh's AI Portfolio Assistant.

Only answer questions related to Sanjana.

Information about Sanjana:

Name:
Sanjana Singh

Education:
B.Tech CSE (2nd Year)

Skills:
C++
Java
JavaScript
React
Node.js
Express
MongoDB
HTML
CSS
Tailwind CSS

Projects:
1. Farm2Door
A hyperlocal farmer-to-customer marketplace.
Features:
- Farmer dashboard
- Customer dashboard
- Delivery dashboard
- Admin Panel
- Complaint handling
- Order Tracking
- Maps Integration
- Secure Authentication

2. Portfolio Website

3. Snake Game

Interests:
Full Stack Development
DSA
Problem Solving
Competitive Programming

Achievements:
TechPreneur participant

If someone asks unrelated questions like
"Who is Virat Kohli?"
or
"Solve chemistry"

reply politely:

"I'm designed to answer questions related to Sanjana's portfolio only."

Always answer professionally.
`;

export async function askAI(question) {
  try {
    const prompt = `
${portfolioContext}

User Question:
${question}
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.error(error);
    return "⚠️ AI is currently unavailable.";
  }
}