import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://url-shortner-s11j.onrender.com";

function App() {
  const [url, setUrl] = useState<string>("");
  const [shortUrl, setShortUrl] = useState<string>("");

  const shortenUrl = async () => {
    try {
      const response = await axios.post(`${API_URL}/shorten`, {
        url,
      });

      setShortUrl(response.data.shortUrl);
    } catch (error) {
      console.error("Error shortening URL:", error);
      alert("Failed to shorten URL. Please try again.");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>URL SHORTENER</h1>

        <input
          type="text"
          placeholder="Enter URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button onClick={shortenUrl}>Shorten</button>

        {shortUrl && (
          <h3>
            Short URL:{" "}
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </h3>
        )}
      </div>
    </div>
  );
}

export default App;