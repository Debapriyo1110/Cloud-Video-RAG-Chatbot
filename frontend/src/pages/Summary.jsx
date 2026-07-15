import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import API_URL from "../config";

function Summary() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] =
    useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/videos`)
      .then((res) => res.json())
      .then((data) => {
        setVideos(data);

        if (data.length > 0) {
          setSelectedVideo(data[0].filename);
        }
      })
      .catch(console.error);
  }, []);

  const generateSummary = async () => {
    if (!selectedVideo) {
      alert("Please select a video.");
      return;
    }

    try {
      setLoading(true);
      setSummary("Generating summary...");

      const response = await fetch(
        `${API_URL}/summary`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            filename: selectedVideo,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to generate summary."
        );
      }

      const data = await response.json();

      setSummary(data.summary);
    } catch (error) {
      console.log(error);
      setSummary(
        "Error generating summary."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Sidebar />

      <Navbar />

      <div
        style={{
          marginLeft: "300px",
          marginTop: "80px",
          padding: "30px",
          background: "#F4F6F9",
          minHeight: "100vh",
        }}
      >
        <h1>Lecture Summary</h1>

        <br />

        <label>
          <b>Select Video</b>
        </label>

        <br />
        <br />

        <select
          value={selectedVideo}
          onChange={(e) =>
            setSelectedVideo(
              e.target.value
            )
          }
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
          }}
        >
          {videos.length === 0 ? (
            <option>
              No uploaded videos
            </option>
          ) : (
            videos.map((video) => (
              <option
                key={video.filename}
                value={video.filename}
              >
                {video.filename}
              </option>
            ))
          )}
        </select>

        <br />
        <br />

        <button
          onClick={generateSummary}
          disabled={loading}
          style={{
            padding: "15px 30px",
            background: "#2563EB",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "17px",
          }}
        >
          {loading
            ? "Generating..."
            : "Generate Summary"}
        </button>

        <br />
        <br />

        <textarea
          rows="20"
          style={{
            width: "100%",
            padding: "20px",
            borderRadius: "12px",
          }}
          placeholder="Summary will appear here..."
          value={summary}
          readOnly
        />
      </div>
    </div>
  );
}

export default Summary;