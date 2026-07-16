import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import API_URL from "../config";

function Notes() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] =
    useState("");
  const [notes, setNotes] = useState("");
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

  // Fetch Notes
  const generateNotes = async () => {
    if (!selectedVideo) {
      alert("Please select a video.");
      return;
    }

    try {
      setLoading(true);
      setNotes("Loading notes...");

      // Remove .mp4 extension
      const videoName =
        selectedVideo.substring(
          0,
          selectedVideo.lastIndexOf(".")
        );

      const response = await fetch(
        `${API_URL}/notes/${encodeURIComponent(
          videoName
        )}`
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch notes."
        );
      }

      const data =
        await response.json();

      setNotes(data.notes);
    } catch (error) {
      console.log(error);

      setNotes(
        "Error loading notes."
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
        <h1>Lecture Notes</h1>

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
          onClick={generateNotes}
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
            : "Generate Notes"}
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
          placeholder="Generated notes will appear here..."
          value={notes}
          readOnly
        />
      </div>
    </div>
  );
}

export default Notes;