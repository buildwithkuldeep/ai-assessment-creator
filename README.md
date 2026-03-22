# AI Assessment Creator

An AI-powered web application that allows teachers to generate structured question papers automatically.

---

## 🚀 Features

- Create assignment with custom inputs
- Upload reference file (PDF/text)
- AI-generated question paper
- Structured sections (A, B, etc.)
- Difficulty tagging (Easy/Medium/Hard)
- Real-time updates using WebSocket
- Download question paper as PDF

---

## 🧠 Tech Stack

Frontend:
- Next.js (TypeScript)
- Zustand
- Socket.IO Client

Backend:
- Node.js + Express
- MongoDB
- Redis + BullMQ

AI:
- OpenRouter (Mistral model)

---

## ⚙️ System Architecture

User → Frontend → API → Queue → Worker → AI → DB → WebSocket → UI

---

## 📦 Setup Instructions

### 1. Clone repo

```bash
git clone https://github.com/your-username/ai-assessment-creator.git
cd ai-assessment-creator
install dependecies
npm install
cd apps/frontend && npm install



cd apps/frontend
npm run dev
cd ../backend && npm install


---

# 🧠 4. ADD ARCHITECTURE (EXPLAIN LIKE SENIOR)

Add this to README:

```text
Frontend (Next.js)
    ↓
Backend API (Express)
    ↓
Queue (BullMQ + Redis)
    ↓
Worker (AI processing)
    ↓
MongoDB (store result)
    ↓
WebSocket (real-time update)
    ↓
Frontend UI



✅ Form works
✅ API works
✅ Queue works
✅ Worker works
other thing do not work
