# 🤖 AI Sheets Assistant

> A Google Apps Script add-on that brings the power of **Google Gemini AI** directly into your Google Sheets.

![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=google-sheets&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini%20AI-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Apps Script](https://img.shields.io/badge/Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)

## ✨ Features

| Feature | Description |
|---------|-------------|
| 💬 **AI Chat Sidebar** | Ask questions about your sheet data in natural language |
| 📋 **Summarize Selection** | Summarize any selected cells with one click |
| 📊 **Analyze Sheet** | Get key insights and recommendations from your data |
| ✨ **Generate Formula** | Describe what you need — AI writes the formula |
| 🔒 **Secure API Key** | API key stored in Script Properties, never in the code |

## 🚀 Setup (5 minutes)

### Step 1 — Get a free Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click **"Create API Key"**
3. Copy the key

### Step 2 — Add the script to your Google Sheet

1. Open any Google Sheet
2. Click **Extensions → Apps Script**
3. Delete the default `Code.gs` content
4. Copy the content of [`Code.gs`](./Code.gs) and paste it
5. Click **New File → HTML** and name it `Sidebar`
6. Copy the content of [`Sidebar.html`](./Sidebar.html) and paste it
7. Go to **Project Settings → Edit `appsscript.json`** and replace with the content of [`appsscript.json`](./appsscript.json)
8. Click **Save** (Ctrl+S)

### Step 3 — Set your API Key

1. Reload your Google Sheet
2. A new menu **"🤖 AI Assistant"** will appear
3. Click **🤖 AI Assistant → ⚙️ Set API Key**
4. Paste your Gemini API key

That's it! 🎉

## 📖 Usage

### Chat Sidebar
Click **🤖 AI Assistant → 💬 Open Chat Panel** to open the sidebar.

Ask anything like:
- *"Which row has the highest value?"*
- *"Are there any duplicate entries?"*
- *"What formula should I use to calculate the average of column B?"*

Use quick-action buttons at the top for common tasks.

### Menu Actions

- **📋 Summarize Selection** — Select cells, then click this to get a natural language summary
- **📊 Analyze Sheet** — Analyzes the entire sheet and returns insights + recommendations
- **✨ Generate Formula** — Describe your goal, get back a ready-to-use Google Sheets formula

## 🛠️ Tech Stack

- **Google Apps Script** (V8 runtime)
- **Google Gemini 1.5 Flash** API
- **HTML/CSS/JavaScript** (sidebar UI)
- **Google Sheets API** (via SpreadsheetApp)

## 🔐 Privacy & Security

- Your API key is stored in **Script Properties** — encrypted by Google, never visible in code
- Sheet data is sent to Gemini only when you explicitly ask a question
- No data is stored or logged anywhere

## 📄 License

MIT — feel free to use, modify, and share.
