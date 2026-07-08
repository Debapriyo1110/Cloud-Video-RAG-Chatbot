import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";

function Dashboard() {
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
            value="0"
            color="#2563eb"
          />

          <StatsCard
            title="Questions"
            value="0"
            color="#16a34a"
          />

          <StatsCard
            title="Embeddings"
            value="0"
            color="#dc2626"
          />

          <StatsCard
            title="Storage"
            value="0 MB"
            color="#ea580c"
          />
        </div>

        <br /><br />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0px 4px 12px rgba(0,0,0,.1)",
          }}
        >

          <h2>Recent Uploads</h2>

          <hr />

          <p>No videos uploaded yet.</p>

        </div>

        <br />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0px 4px 12px rgba(0,0,0,.1)",
          }}
        >

          <h2>Quick Actions</h2>

          <br />

          <button style={btn}>
            Upload Video
          </button>

          <button style={btn}>
            Open Chat
          </button>

          <button style={btn}>
            Generate Notes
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