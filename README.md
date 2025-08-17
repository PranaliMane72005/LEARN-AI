📚 LearnAI

An AI-powered study helper built with Next.js!
It includes three main tools: Flashcard Maker, Quiz Generator, and Ask-Me Study Buddy.

✨ Features
🃏 Flashcard Maker

Turn notes into smart flashcards

Flip cards to test yourself

Create many flashcards at once

📝 Quiz Generator

Paste text and get auto-generated quizzes

Multiple choice questions with answers

See instant feedback & explanations

🤖 Study Buddy

Ask any study question and get AI explanations

Chat back and forth for deeper learning

Works for any subject

🚀 Getting Started
Install & Run

Go to project folder:

cd nextjs-app


Install packages:

npm install


Start development server:

npm run dev


Open in browser: http://localhost:3000

📂 Project Structure
nextjs-app/
├── app/
│   ├── api/
│   │   ├── flashcards/route.ts     # Flashcard generator
│   │   ├── quiz/route.ts           # Quiz generator
│   │   └── study-buddy/route.ts    # Study buddy chat
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Main interface
├── package.json
└── tsconfig.json

🎯 How to Use

Flashcards → Paste notes → Click Generate → Flip & review

Quiz → Paste text → Click Create Quiz → Answer & check results

Study Buddy → Ask questions → Get instant AI explanations

🤖 AI Setup

This project uses Ollama with the llama3.2:1b model.
Make sure you have it installed:

ollama pull llama3.2:1b

🎨 Customization

Change UI → app/page.tsx

Update styles → app/globals.css

Modify AI prompts → app/api/... routes

Add new features → create new routes

📖 Who Can Use It?

Students → Make study notes, flashcards & quizzes

Teachers → Create quick quizzes & study materials

Self-learners → Ask AI anything & learn interactively

Exam Prep → Practice questions & self-test

