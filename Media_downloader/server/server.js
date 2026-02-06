import express from "express";
import cors from "cors";
import ytdlp from "yt-dlp-exec";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const DOWNLOAD_DIR = "downloads";

if (!fs.existsSync(DOWNLOAD_DIR)) {
  fs.mkdirSync(DOWNLOAD_DIR);
}

app.post("/download", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL missing" });
  }

  try {
    // Download using original title as filename
    await ytdlp(url, {
      output: `${DOWNLOAD_DIR}/%(title)s.%(ext)s`,
      format: "mp4"
    });

    // Find the newest downloaded file
    const files = fs.readdirSync(DOWNLOAD_DIR)
      .map(file => ({
        file,
        time: fs.statSync(path.join(DOWNLOAD_DIR, file)).mtime.getTime()
      }))
      .sort((a, b) => b.time - a.time);

    const latestFile = files[0].file;

    // Send file with real name
    res.download(path.join(DOWNLOAD_DIR, latestFile), latestFile);
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({ error: "Download failed" });
  }
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
