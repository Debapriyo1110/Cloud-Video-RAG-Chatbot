import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Processing() {

    const steps = [

        {
            title: "Video Uploaded",
            status: "Completed",
            progress: "100%"
        },

        {
            title: "Audio Extraction",
            status: "Completed",
            progress: "100%"
        },

        {
            title: "Speech-to-Text (Whisper)",
            status: "Completed",
            progress: "100%"
        },

        {
            title: "Text Chunking",
            status: "Completed",
            progress: "100%"
        },

        {
            title: "Embedding Generation",
            status: "Completed",
            progress: "100%"
        },

        {
            title: "Upload to Qdrant Cloud",
            status: "Completed",
            progress: "100%"
        },

        {
            title: "Ready for Question Answering",
            status: "Ready",
            progress: "100%"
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

                <h1>Video Processing Status</h1>

                <br/>

                {

                    steps.map((step,index)=>(

                        <div

                            key={index}

                            style={card}

                        >

                            <h3>{step.title}</h3>

                            <p>Status : {step.status}</p>

                            <progress

                                value="100"

                                max="100"

                                style={{
                                    width:"100%",
                                    height:"20px"
                                }}

                            />

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

const card={

    background:"white",

    padding:"20px",

    borderRadius:"15px",

    marginBottom:"20px",

    boxShadow:"0px 5px 12px rgba(0,0,0,.1)"

};

export default Processing;