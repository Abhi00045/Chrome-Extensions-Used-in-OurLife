# ⚡ Universal Media Downloader  

![Node](https://img.shields.io/badge/Node.js-20-green)
![Docker](https://img.shields.io/badge/Docker-ready-blue)
![Chrome](https://img.shields.io/badge/Chrome-Extension-orange)
![Status](https://img.shields.io/badge/Build-Stable-brightgreen)

A clean Chrome extension with a Node.js backend that lets you download videos from social platforms instantly.

No ads. No shady sites. Just paste link → download.

---

## 🚀 Features

✔ Chrome extension popup UI (dark mode)  
✔ Download videos from social platforms  
✔ Smart real filenames  
✔ Auto folders by platform  
✔ Dockerized backend (24/7 ready)  
✔ Fast & secure  

---

## 📸 Screenshots

_Add screenshots of your extension popup and downloads here_

/screenshots/ui.png
/screenshots/download.png


---

## 📁 Project Structure

media-downloader/
├ client/ (Chrome Extension - React + Vite)
└ server/ (Node.js Backend + Docker)


---

## 🧩 Requirements

• Node.js 18+  
• Docker (recommended)  
• Google Chrome  

---

## ▶️ Backend Setup (Docker – recommended)

```bash
cd server
docker build -t media-downloader .
docker run -d -p 5000:5000 --restart unless-stopped media-downloader
Check running:

docker ps
💻 Chrome Extension Setup
cd client
npm install
npm run build
Open Chrome:

chrome://extensions
→ Developer Mode ON
→ Load unpacked
→ select client/dist
📥 How It Works
Open the extension

Paste media link

Click download

File saved inside server/downloads/

📄 manifest.json
Place this file in client/ and client/dist/:

{
  "manifest_version": 3,
  "name": "Universal Media Downloader",
  "version": "1.0",
  "description": "Download media instantly from social platforms",
  "action": { "default_popup": "index.html" },
  "permissions": ["downloads", "storage"]
}