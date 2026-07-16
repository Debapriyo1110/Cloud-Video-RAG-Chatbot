import { useState } from "react";
import api from "../services/api";

function UploadBox() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a video first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("Uploading and processing video...");

      const response = await api.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setMessage(response.data.message);
      setFile(null);
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.detail ||
        "Video upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "white",
        padding: "40px",
        borderRadius: "20px",
        boxShadow:
          "0 8px 20px rgba(0,0,0,0.1)",
        maxWidth: "750px",
      }}
    >
      <h2
        style={{
          marginBottom: "30px",
          fontSize: "30px",
        }}
      >
        🎥 Upload Lecture Video
      </h2>

      <div
        style={{
          border: "2px dashed #2563EB",
          borderRadius: "15px",
          padding: "40px",
          textAlign: "center",
          background: "#F8FAFC",
          marginBottom: "25px",
        }}
      >
        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

        <p
          style={{
            marginTop: "20px",
            color: "#6B7280",
          }}
        >
          Select an MP4, AVI, or MOV file
        </p>
      </div>

      {file && (
        <div
          style={{
            background: "#EFF6FF",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "25px",
          }}
        >
          <p>
            <b>📄 File:</b> {file.name}
          </p>

          <p>
            <b>📦 Size:</b>{" "}
            {(file.size / 1024 / 1024).toFixed(
              2
            )}{" "}
            MB
          </p>

          <p>
            <b>🎬 Type:</b> {file.type}
          </p>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
        style={{
          background: "#2563EB",
          color: "white",
          border: "none",
          padding: "15px 35px",
          borderRadius: "12px",
          fontSize: "17px",
          cursor: "pointer",
        }}
      >
        {loading
          ? "⏳ Processing..."
          : "🚀 Upload Video"}
      </button>

      {message && (
        <div
          style={{
            marginTop: "30px",
            padding: "15px",
            borderRadius: "12px",
            background: "#F3F4F6",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default UploadBox;