import { Link, useLocation } from "react-router-dom";

function Sidebar() {

    const location = useLocation();

    const menuItems = [

        {
            title: "Dashboard",
            icon: "🏠",
            path: "/"
        },

        {
            title: "Upload Video",
            icon: "📤",
            path: "/upload"
        },

        {
            title: "Video Library",
            icon: "📚",
            path: "/library"
        },

        {
            title: "Question Answering",
            icon: "❓",
            path: "/chat"
        },

        {
            title: "Processing Status",
            icon: "⚙️",
            path: "/processing"
        },

        {
            title: "Summary",
            icon: "📝",
            path: "/summary"
        },

        {
            title: "Lecture Notes",
            icon: "📄",
            path: "/notes"
        },

        {
            title: "Settings",
            icon: "🔧",
            path: "/settings"
        },

        {
            title: "About",
            icon: "ℹ️",
            path: "/about"
        }

    ];

    return (

        <div

            style={{

                width: "300px",

                height: "100vh",

                background: "#1E293B",

                color: "white",

                position: "fixed",

                top: 0,

                left: 0,

                padding: "25px",

                boxSizing: "border-box",

                overflowY: "auto"

            }}

        >

            <h1

                style={{

                    textAlign: "center",

                    marginBottom: "35px"

                }}

            >

                🎥 Video-RAG

            </h1>

            <hr />

            <div

                style={{

                    marginTop: "25px",

                    display: "flex",

                    flexDirection: "column",

                    gap: "10px"

                }}

            >

                {

                    menuItems.map((item) => (

                        <Link

                            key={item.path}

                            to={item.path}

                            style={{

                                textDecoration: "none",

                                color: "white",

                                padding: "15px",

                                borderRadius: "10px",

                                background:

                                    location.pathname === item.path

                                        ? "#2563EB"

                                        : "transparent",

                                transition: "0.3s",

                                fontSize: "18px"

                            }}

                        >

                            {item.icon} &nbsp; {item.title}

                        </Link>

                    ))

                }

            </div>

            <div

                style={{

                    position: "absolute",

                    bottom: "30px",

                    left: "25px",

                    right: "25px"

                }}

            >

                <hr />

                <p
                    style={{
                        textAlign: "center",
                        color: "#CBD5E1"
                    }}
                >
                    Cloud Video-RAG
                </p>

                <p
                    style={{
                        textAlign: "center",
                        fontSize: "14px",
                        color: "#94A3B8"
                    }}
                >
                    IDEAS-TIH Internship 2026
                </p>

            </div>

        </div>

    );

}

export default Sidebar;