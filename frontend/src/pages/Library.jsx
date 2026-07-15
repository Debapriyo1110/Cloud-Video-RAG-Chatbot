import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API_URL from "../config";

function Library() {
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/videos`)
      .then((res) => res.json())
      .then((data) => setVideos(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredVideos = videos.filter((video) =>
    video.filename
      .toLowerCase()
      .includes(search.toLowerCase())
  );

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
        <h1>Video Library</h1>

        <br />

        <input
          type="text"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid gray",
          }}
        />

        <br />
        <br />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(320px,1fr))",
            gap: "25px",
          }}
        >
          {filteredVideos.length === 0 ? (
            <h3>No videos uploaded yet.</h3>
          ) : (
            filteredVideos.map((video, index) => (
              <div
                key={index}
                style={{
                  background: "white",
                  borderRadius: "15px",
                  padding: "20px",
                  boxShadow:
                    "0px 5px 12px rgba(0,0,0,.12)",
                }}
              >
                <h2>🎥 {video.filename}</h2>

                <hr />

                <p>
                  <b>Uploaded:</b>{" "}
                  {video.upload_time}
                </p>

                <p>
                  <b>Chunks:</b>{" "}
                  {video.chunks}
                </p>

                <p>
                  <b>Embeddings:</b>{" "}
                  {video.embeddings}
                </p>

                <p>
                  <b>Status:</b> Processed
                </p>

                <br />

                <a
                  href={video.s3_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button style={buttonStyle}>
                    Open
                  </button>
                </a>

                <button style={buttonStyle}>
                  Chat
                </button>

                <button style={deleteButton}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "10px 18px",
  background: "#2563EB",
  color: "white",
  border: "none",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer",
};

const deleteButton = {
  padding: "10px 18px",
  background: "#DC2626",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Library;