import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import API_URL from "../config";

function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/videos`)
      .then((res) => res.json())
      .then((data) => {
        setVideos(data);

        if (data.length > 0) {
          setSelectedVideo(data[0].filename);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const askQuestion = async () => {
    if (question.trim() === "") {
      alert("Please enter a question.");
      return;
    }

    try {
      setAnswer("Generating answer...");

      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
          filename: selectedVideo,
        }),
      });

      if (!response.ok) {
        throw new Error(
          "Failed to get response from backend."
        );
      }

      const data = await response.json();

      setAnswer(data.answer || "No answer received.");
    } catch (error) {
      console.log(error);
      setAnswer("Error generating answer.");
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
        <h1>Question Answering</h1>

        <br />

        <label>
          <b>Select Video</b>
        </label>

        <br />
        <br />

        <select
          value={selectedVideo}
          onChange={(e) =>
            setSelectedVideo(e.target.value)
          }
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
          }}
        >
          {videos.length === 0 ? (
            <option>No uploaded videos</option>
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

        <label>
          <b>Enter Your Question</b>
        </label>

        <br />
        <br />

        <textarea
          rows="6"
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
          }}
          placeholder="Example: What is supervised learning?"
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
        />

        <br />
        <br />

        <button
          onClick={askQuestion}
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
          Get Answer
        </button>

        <br />
        <br />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow:
              "0 5px 12px rgba(0,0,0,.1)",
          }}
        >
          <h2>Answer</h2>

          <hr />

          <p>
            {answer ||
              "No answer generated yet."}
          </p>

          <br />

          <h3>Source</h3>

          <p>
            Video:{" "}
            {selectedVideo || "No video selected"}
          </p>

          <p>Timestamp: -</p>
        </div>
      </div>
    </div>
  );
}

export default Chat;