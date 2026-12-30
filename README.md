# 🤖 AI Code Reviewer

An AI-powered code review tool that analyzes source code and provides helpful feedback to improve code quality.

## 🚀 Features

- 🔍 Detect potential bugs in code
- 🔐 Identify security issues
- ⚡ Suggest performance improvements
- 🧹 Improve code quality and readability
- 💡 Beginner-friendly explanations and suggestions
- 🤖 AI-powered code analysis using Google Gemini

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Google Gemini API

## 📁 Project Structure

```text
AI-Code-Reviewer/
├── Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── server/
    ├── src/
    │   ├── Controllers/
    │   ├── Services/
    │   └── routes/
    ├── server.js
    └── package.json
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/mohitchincholkar/AI-Code-Reviewer.git
```

### 2. Setup Backend

```bash
cd AI-Code-Reviewer/server
npm install
```

Create a `.env` file inside the `server` folder:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd AI-Code-Reviewer/Frontend
npm install
npm run dev
```

## 🔗 API Endpoint

`POST /api/ai/get-response`

Request body:

```json
{
  "code": "console.log('Hello World')"
}
```

## 👨‍💻 Author

**Mohit Chincholkar**

- GitHub: [@mohitchincholkar](https://github.com/mohitchincholkar)
- LinkedIn: [Mohit Chincholkar](https://linkedin.com/in/mohit-chincholkar65)
- Portfolio: [My Portfolio](https://portfolio-2k25.netlify.app)

---

⭐ If you find this project useful, consider giving it a star!
