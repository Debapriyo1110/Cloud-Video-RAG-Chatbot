import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Library() {

    const videos = [
        {
            id: 1,
            name: "Machine Learning.mp4",
            size: "250 MB",
            date: "06 July 2026",
            status: "Processed"
        },
        {
            id: 2,
            name: "Statistics Lecture.mp4",
            size: "180 MB",
            date: "05 July 2026",
            status: "Processed"
        },
        {
            id: 3,
            name: "Deep Learning.mp4",
            size: "420 MB",
            date: "04 July 2026",
            status: "Processing"
        }
    ];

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
                    minHeight: "100vh"
                }}
            >

                <h1>Video Library</h1>

                <br />

                <input
                    type="text"
                    placeholder="Search videos..."
                    style={{
                        width: "350px",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid gray"
                    }}
                />

                <br /><br />

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
                        gap: "25px"
                    }}
                >

                    {

                        videos.map((video) => (

                            <div
                                key={video.id}
                                style={{
                                    background: "white",
                                    borderRadius: "15px",
                                    padding: "20px",
                                    boxShadow: "0px 5px 12px rgba(0,0,0,.12)"
                                }}
                            >

                                <h2>🎥 {video.name}</h2>

                                <hr />

                                <p><b>Size:</b> {video.size}</p>

                                <p><b>Uploaded:</b> {video.date}</p>

                                <p><b>Status:</b> {video.status}</p>

                                <br />

                                <button style={buttonStyle}>
                                    Open
                                </button>

                                <button style={buttonStyle}>
                                    Chat
                                </button>

                                <button style={deleteButton}>
                                    Delete
                                </button>

                            </div>

                        ))

                    }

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

    cursor: "pointer"

};

const deleteButton = {

    padding: "10px 18px",

    background: "#DC2626",

    color: "white",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer"

};

export default Library;