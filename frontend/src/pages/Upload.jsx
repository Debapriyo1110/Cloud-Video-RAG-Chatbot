import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import UploadBox from "../components/UploadBox";

function Upload() {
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
        <h1>Upload Video</h1>

        <br />

        <UploadBox />
      </div>
    </div>
  );
}

export default Upload;