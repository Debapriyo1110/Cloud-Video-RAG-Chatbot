import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

function Dashboard() {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/videos`)
      .then((res) => res.json())
      .then((data) => setVideos(data))
      .catch((err) => console.log(err));
  }, []);

  const totalVideos = videos.length;

  const totalEmbeddings = videos.reduce(
    (sum, video) => sum + (video.embeddings || 0),
    0
  );

  const recentVideos = videos.slice(-5).reverse();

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
        <h1>Dashboard</h1>

        <br />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "25px",
          }}
        >
          <StatsCard
            title="Videos"
            value={totalVideos}
            color="#2563eb"
          />

          <StatsCard
            title="Questions"
            value="0"
            color="#16a34a"
          />

          <StatsCard
            title="Embeddings"
            value={totalEmbeddings}
            color="#dc2626"
          />

          <StatsCard
            title="Storage"
            value="-"
            color="#ea580c"
          />
        </div>

        <br />
        <br />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow:
              "0px 4px 12px rgba(0,0,0,.1)",
          }}
        >
          <h2>Recent Uploads</h2>

          <hr />

          {recentVideos.length === 0 ? (
            <p>No videos uploaded yet.</p>
          ) : (
            recentVideos.map((video, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "15px",
                }}
              >
                <h3>{video.filename}</h3>

                <p>
                  Uploaded:
                  {" "}
                  {video.upload_time}
                </p>

                <p>
                  Chunks:
                  {" "}
                  {video.chunks}
                </p>

                <hr />
              </div>
            ))
          )}
        </div>

        <br />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow:
              "0px 4px 12px rgba(0,0,0,.1)",
          }}
        >
          <h2>Quick Actions</h2>

          <br />

          <button
            style={btn}
            onClick={() =>
              navigate("/upload")
            }
          >
            Upload Video
          </button>

          <button
            style={btn}
            onClick={() =>
              navigate("/chat")
            }
          >
            Open Chat
          </button>

          <button
            style={btn}
            onClick={() =>
              navigate("/library")
            }
          >
            Open Library
          </button>
        </div>
      </div>
    </div>
  );
}

const btn = {
  padding: "15px 25px",
  marginRight: "20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "17px",
};

export default Dashboard;