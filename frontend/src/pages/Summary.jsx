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

  // Fetch uploaded videos
  useEffect(() => {
    fetch(`${API_URL}/videos`)
      .then((res) => res.json())
      .then((data) => {
        setVideos(data);

        if (data.length > 0) {
          setSelectedVideo(
            data[0].filename
          );
        }
      })
      .catch((err) =>
        console.log(err)
      );
  }, []);

  // Fetch Summary
  const generateSummary = async () => {
    if (!selectedVideo) {
      alert("Please select a video.");
      return;
    }

    try {
      setLoading(true);
      setSummary("Loading summary...");

      // Remove file extension
      const videoName =
        selectedVideo.substring(
          0,
          selectedVideo.lastIndexOf(".")
        );

      const response = await fetch(
        `${API_URL}/summary/${encodeURIComponent(
          videoName
        )}`
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch summary."
        );
      }

      const data =
        await response.json();

      setSummary(data.summary);
    } catch (error) {
      console.log(error);

      setSummary(
        "Error loading summary."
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
            width: "450px",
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
            ? "Loading..."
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
            resize: "none",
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