import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState } from "react";
import api from "../services/api";

function Upload(){

    const[file,setFile]=useState(null);

    const[message,setMessage]=useState("");

    const uploadVideo=async()=>{

        if(!file){

            alert("Select a video first");

            return;
        }

        const formData=new FormData();

        formData.append("file",file);

        try{

            const response=await api.post(
                "/upload",
                formData
            );

            setMessage(response.data.message);

        }

        catch(error){

            setMessage("Upload Failed");

        }

    }

    return(

        <div>

            <Sidebar/>

            <Navbar/>

            <div
                style={{
                    marginLeft:"300px",
                    marginTop:"80px",
                    padding:"30px"
                }}
            >

                <h1>Upload Video</h1>

                <br/>

                <input

                    type="file"

                    accept="video/*"

                    onChange={(e)=>setFile(e.target.files[0])}

                />

                <br/><br/>

                {

                    file &&

                    <div>

                        <p><b>Name:</b> {file.name}</p>

                        <p><b>Size:</b> {(file.size/1024/1024).toFixed(2)} MB</p>

                    </div>

                }

                <br/>

                <button

                    onClick={uploadVideo}

                >

                    Upload

                </button>

                <br/><br/>

                <h3>{message}</h3>

            </div>

        </div>

    )

}

export default Upload;