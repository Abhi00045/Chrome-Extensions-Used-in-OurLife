import { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const download = async () => {
    if (!url) return alert("Paste a link first 😈");

    setLoading(true);

    const res = await fetch("http://localhost:5000/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    const blob = await res.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    const filename = res.headers
  .get("content-disposition")
  ?.split("filename=")[1]
  ?.replace(/"/g, "");

link.download = filename || "download.mp4";

    link.click();

    setLoading(false);
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>PASTE THERE</h2>

      <input
        placeholder="Paste media link here"
        value={url}
        onChange={e => setUrl(e.target.value)}
        style={styles.input}
      />

      <button
        onClick={download}
        style={{
          ...styles.button,
          opacity: loading ? 0.7 : 1
        }}
      >
        {loading ? "Downloading..." : "Download Now"}
      </button>

      <p style={styles.footer}>Fast • Clean • No Ads</p>
    </div>
  );
}

const styles = {
  wrapper: {
    width: 280,
    padding: 16,
    background: "linear-gradient(145deg,#0f0f1a,#05050c)",
    borderRadius: 16,
    color: "#fff",
    boxShadow: "0 0 25px rgba(0,255,255,0.15)",
    fontFamily: "system-ui"
  },
  title: {
    textAlign: "center" as const,
    marginBottom: 12,
    color: "#00ffe1",
    letterSpacing: 1
  },
  input: {
    width: "90%",
    padding: "10px 10px",
    borderRadius: 10,
    background: "#0b0b16",
    border: "1px solid #1affff",
    color: "#fff",
    outline: "none",
    marginBottom: 12
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg,#00ffe1,#00b3ff)",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 15px rgba(0,255,255,0.6)"
  },
  footer: {
    textAlign: "center" as const,
    marginTop: 10,
    fontSize: 12,
    color: "#7ffcff"
  }
};
