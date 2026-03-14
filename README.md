# KALNET AI Task – AI Study Topic Explainer

## Project Description
The **AI Study Topic Explainer** is a web application designed to help students quickly understand any study topic. Instead of searching across multiple websites, a student can enter a topic, and the app instantly generates a **simple, student-friendly explanation** using AI.

**Example:**  
- Input: `Photosynthesis`  
- Output: `Photosynthesis is the process by which plants make their own food using sunlight, carbon dioxide, and water. The plant uses energy from sunlight to convert these into glucose, which helps it grow and survive.`

---

## How AI API Was Used
- The app integrates **Google Gemini API** to generate explanations.  
- Workflow:
  1. Student enters a topic → `/api/explain` endpoint receives it.  
  2. Sends a prompt to the AI API requesting a **short, easy-to-understand explanation** suitable for students.  
  3. AI returns the explanation → displayed on the page.

**Prompt Example:**
Explain the topic "Photosynthesis" in simple terms suitable for a school student.

---

## Features
- Topic input page for students to enter any study topic.  
- AI-generated explanation displayed instantly.  
- Loading indicator while the AI response is generated.  
- Error handling for empty input or API failures.  
- Clean, responsive UI built with Tailwind CSS.

---

## Project Folder Structure
app/
├ page.tsx # Main Home page
├ api/
│ └ explain/route.ts # API route for AI explanations
├ globals.css # Global styles
└ layout.tsx # App layout
components/
├ TopicInput.tsx # Input component for topics
└ ExplanationCard.tsx # Component to display explanation
lib/
└ aiClient.ts # AI client using Gemini API
public/
└ assets (icons/images)

---

## Setup Instructions (Local Development)
1. **Clone the repository**

git clone https://github.com/UshasreeNirumalla/kalnetAI-studyyy.git
cd kalnetAI-studyyy
2.Install dependencies

npm install

2.Add environment variable

Create .env.local in the root folder:

GEMINI_API_KEY=your_gemini_api_key_here

3.Run the development server

npm run dev

4.Open http://localhost:3000
 in your browser.

GitHub Repository

https://github.com/UshasreeNirumalla/kalnetAI-studyyy

Vercel Deployment Link

https://kalnet-ai-studyyy.vercel.app/

Author

Ushasree Nirumalla – B.Tech Computer Science Student 
