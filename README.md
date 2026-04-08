# ⚡ SmartText AI

A comprehensive, glassmorphism-themed text processing and AI utility platform. SmartText AI is built with modern web technologies to handle all of your formatting, extracting, copying, and AI-generation needs effortlessly without compromising privacy. 

![SmartText AI Dashboard](./src/assets/react.svg) *(Screenshot placeholder)*

***

## 🚀 Key Features

### 1. 🤖 True AI Assistant
Powered by the **Google Gemini 2.5 Flash API**. 
Bring your own free API key (safely stored locally in your browser) to instantly:
- **Summarize** huge walls of text into punchy bullets.
- **Fix Grammar**, spelling, and punctuation instantly.
- **Rewrite** input into Professional, Casual, Academic, or Sarcastic tones.

### 2. 🧹 Text Cleaner
Scrub out annoying boilerplate, hidden characters, copy-paste artifacts, and custom keywords in milliseconds.

### 3. ✨ Format & Compare Tools
- Uppercase, Lowercase, Title Case, and Remove Duplicate Lines instantly.
- Compare two blocks of text side-by-side with a detailed visual Diff highlighting additions and deletions.

### 4. 🔗 Smart Data Extractor
Drop an absolute mess of text into the extractor and automatically farm out all hidden **Emails, URLs, Numbers, and Hashtags** into a neat list.

### 5. 🔄 Markdown & HTML Converter
Easily swap structural formats between clean Markdown syntax and raw HTML code.

### 6. 📄 Drag & Drop Support
Ditch the copy paste. Every tool in the suite natively accepts dragged-and-dropped:
- `.txt`
- `.csv`
- `.json`
- `.html` & `.md`
- `.pdf` (Parsed natively via pdf.js)
- `.docx` (Parsed natively via mammoth)

### 7. 🔊 Read Aloud (Text-to-Speech)
Proofread using your ears. A native Text-to-Speech button allows you to instantly listen to your perfectly cleaned output directly in the browser.

***

## 🧩 The Coursera Browser Extension
SmartText AI also includes a fully standalone Native Chrome Extension (Manifest V3) specifically designed to strip out annoying "Honor Code" and "Protected Content" tracking artifacts when you copy text on Coursera pages. 

**How to Install Strategy:**
1. Navigate to `chrome://extensions/` in Google Chrome or any Chromium browser.
2. Toggle **Developer mode** ON (top right corner).
3. Click **Load unpacked** and select the `/extension` directory inside this project folder.
4. Enjoy floating "Clean & Copy" buttons over any highlighted text!

***

## 🛠️ Stack & Technologies
- **React 19**
- **Vite 8**
- **Tailwind CSS v4**
- **React Router 7**
- **Google Gen AI SDK** 
- **pdfjs-dist & mammoth** (Document Parsing)

## 🏃 Running Locally

1. Clone the repository to your local machine.
2. Navigate to the project directory:
   ```bash
   cd SmartText-AI
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173/` in your browser.

***
*Designed and built with ⚡ & ❤️ for absolute text processing supremacy.*
