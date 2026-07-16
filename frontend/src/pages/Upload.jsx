import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState } from "react";
import api from "../services/api";

function Upload() {

    const [file, setFile] = useState(null);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const uploadVideo = async () => {

        if (!file) {
            alert("Please select a video first.");
            return;
        }

        setLoading(true);
        setMessage("");

        const formData = new FormData();
        formData.append("file", file);

        try {

            const response = await api.post(
                "/upload",
                formData
            );

            setMessage(response.data.message);

            // Optional: clear the selected file after success
            // setFile(null);

        }

        catch (error) {

            setMessage(
                error.response?.data?.detail ||
                "Upload failed. Please try again."
            );

        }

        finally {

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
                    padding: "30px"
                }}
            >

                <h1>Upload Video</h1>

                <br />

                <input
                    type="file"
                    accept="video/*"
                    disabled={loading}
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <br /><br />

                {
                    file &&

                    <div>

                        <p><b>Name:</b> {file.name}</p>

                        <p><b>Size:</b> {(file.size / 1024 / 1024).toFixed(2)} MB</p>

                    </div>
                }

                <br />

                <button
                    onClick={uploadVideo}
                    disabled={loading}
                    style={{
                        padding: "12px 24px",
                        background: loading ? "#9ca3af" : "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: loading ? "not-allowed" : "pointer",
                        fontSize: "16px"
                    }}
                >

                    {loading ? "Processing..." : "Upload"}

                </button>

                <br /><br />

                {
                    loading &&
                    <p>⏳ Uploading and processing your video. This may take a minute...</p>
                }

                {
                    message &&
                    <h3>{message}</h3>
                }

            </div>

        </div>

    );

}

export default Upload;