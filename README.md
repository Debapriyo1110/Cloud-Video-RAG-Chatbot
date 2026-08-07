<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:4F46E5,100:06B6D4&height=250&section=header&text=Cloud%20Video-RAG%20Chatbot&fontSize=38&fontColor=ffffff"/>
</p>

<h1 align="center">
🎥 Cloud Video-RAG Chatbot
</h1>

<h3 align="center">
An AI-Powered Cloud-Based Video Retrieval and Question Answering System
</h3>

<p align="center">

![Python](https://img.shields.io/badge/Python-3.11-blue?style=for-the-badge&logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react)
![AWS](https://img.shields.io/badge/AWS-S3-orange?style=for-the-badge&logo=amazonaws)
![Qdrant](https://img.shields.io/badge/Qdrant-VectorDB-red?style=for-the-badge)
![Gemini](https://img.shields.io/badge/Google-Gemini-blue?style=for-the-badge)

</p>

---


# 📖 About the Project

The **Cloud Video-RAG Chatbot** is an AI-powered cloud application designed to enable intelligent interaction with educational videos through **Retrieval-Augmented Generation (RAG)**.

The system allows users to upload videos securely to **Amazon S3**, automatically extracts speech using **OpenAI Whisper**, generates transcripts with timestamps, creates AI-powered notes and summaries, stores semantic embeddings in **Qdrant Cloud**, and answers user questions using **Google Gemini 2.5 Flash**.

This project integrates modern cloud computing technologies, vector databases, speech recognition, and Large Language Models (LLMs) to provide an efficient and interactive learning experience.

This project was developed under the guidance of

### 👨‍🏫 Dr. Chandan Biswas

**Research Engineer & Product Lead**  
**IDEAS Technology Innovation Hub (IDEAS-TIH)**  
**Indian Statistical Institute (ISI), Kolkata**

---

# 🎯 Objectives

- Upload videos securely to Amazon S3.
- Convert speech into text using OpenAI Whisper.
- Generate structured transcripts with timestamps.
- Produce concise AI-generated notes.
- Generate comprehensive lecture summaries.
- Create semantic embeddings using Sentence Transformers.
- Store embeddings in Qdrant Cloud.
- Retrieve relevant transcript chunks using semantic similarity search.
- Generate context-aware responses using Google Gemini 2.5 Flash.
- Enable efficient learning through conversational AI.

---

# 🚀 Features

- 🎥 Secure Video Upload
- ☁️ Amazon S3 Cloud Storage
- 🎤 Automatic Audio Extraction
- 📝 OpenAI Whisper Speech-to-Text
- ⏱ Timestamp Generation
- 📄 AI-generated Lecture Notes
- 📚 AI-generated Lecture Summary
- ✂ Semantic Text Chunking
- 🧠 Sentence Transformer Embeddings
- 🔍 Qdrant Cloud Vector Database
- 💬 Retrieval-Augmented Chatbot
- 📂 Video Library Management
- ⚡ FastAPI REST Backend
- 🌐 React Frontend
- ☁️ Cloud-based Architecture

---

# 🏗 System Architecture

```text
                       User
                         │
                         ▼
                 React Frontend
                         │
                         ▼
                  FastAPI Backend
                         │
      ┌──────────────────┼──────────────────┐
      │                                     │
      ▼                                     ▼
 Amazon S3                         Audio Extraction
      │                                     │
      ▼                                     ▼
 Video Storage                   OpenAI Whisper
      │                                     │
      └──────────────► Transcript ◄─────────┘
                         │
                         ▼
             Notes & Summary Generation
                         │
                         ▼
                 Timestamp Extraction
                         │
                         ▼
                   Text Chunking
                         │
                         ▼
             Sentence Transformers
                         │
                         ▼
               Qdrant Cloud Vector DB
                         │
                         ▼
           Retrieval-Augmented Generation
                         │
                         ▼
               Google Gemini 2.5 Flash
                         │
                         ▼
                  Chat Response
```

---

# 📂 Project Workflow

```mermaid
flowchart LR

A[Upload Video]
-->B[Amazon S3]

B-->C[Extract Audio]

C-->D[OpenAI Whisper]

D-->E[Transcript]

E-->F[Generate Notes]

E-->G[Generate Summary]

E-->H[Generate Timestamps]

E-->I[Chunk Transcript]

I-->J[Sentence Embeddings]

J-->K[Qdrant Cloud]

K-->L[Semantic Retrieval]

L-->M[Gemini 2.5 Flash]

M-->N[Context-Aware Response]
```

---

# ⚙️ Technologies Used

## Backend

- Python
- FastAPI
- Uvicorn

## Frontend

- React
- Axios
- Tailwind CSS

## Artificial Intelligence

- OpenAI Whisper
- Google Gemini 2.5 Flash
- Sentence Transformers

## Cloud Services

- Amazon S3
- Qdrant Cloud
- DynamoDB

## Database

- Qdrant Vector Database
- DynamoDB

## Development Tools

- Visual Studio Code
- Git
- GitHub
- Vercel

---

# ⚙️ Installation

## Prerequisites

Before running the project, ensure you have installed:

- Python 3.11+
- Node.js 18+
- Git
- npm
- AWS Account
- Google Gemini API Key
- Qdrant Cloud Account

---

## Clone the Repository

```bash
git clone https://github.com/Debapriyo1110/Cloud-Video-RAG-Chatbot.git

cd Cloud-Video-RAG-Chatbot
```

---

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

uvicorn app:app --reload
```

Backend will run on:

```
http://localhost:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## Environment Variables

Create a `.env` file inside the backend directory.

```text
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

AWS_ACCESS_KEY_ID=YOUR_AWS_ACCESS_KEY

AWS_SECRET_ACCESS_KEY=YOUR_SECRET_KEY

AWS_BUCKET_NAME=YOUR_BUCKET_NAME

QDRANT_API_KEY=YOUR_QDRANT_API_KEY

QDRANT_URL=YOUR_QDRANT_URL
```

---

# 📡 REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/upload` | Upload a video |
| GET | `/videos` | Retrieve uploaded videos |
| POST | `/chat` | Ask questions about uploaded videos |
| GET | `/notes/{video}` | Retrieve lecture notes |
| GET | `/summary/{video}` | Retrieve lecture summary |
| GET | `/timestamps/{video}` | Retrieve timestamps |

---

# 📊 Functional Modules

## 🎥 Video Upload

Uploads videos securely to Amazon S3 while storing metadata for future retrieval.

---

## 🎤 Speech Recognition

Extracts audio from uploaded videos and converts speech into text using OpenAI Whisper.

---

## 📝 Notes Generation

Automatically generates concise lecture or meeting notes using Google's Gemini model.

---

## 📄 Summary Generation

Creates structured summaries highlighting the most important concepts discussed in the video.

---

## ⏱ Timestamp Extraction

Associates transcript segments with timestamps, allowing quick navigation within the video.

---

## 🔍 Semantic Search

Uses Sentence Transformers to generate embeddings and stores them in Qdrant Cloud for semantic similarity search.

---

## 💬 Conversational AI

Implements Retrieval-Augmented Generation (RAG) using Google Gemini 2.5 Flash to provide context-aware responses to user queries.

---

# 📸 Application Screenshots

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Upload Video

![Upload](screenshots/upload.png)

---

## Video Library

![Library](screenshots/library.png)

---

## Chat Interface

![Chat](screenshots/chat.png)

---

## Lecture Summary

![Summary](screenshots/summary.png)

---

## Lecture Notes

![Notes](screenshots/notes.png)

---

# 🎬 Live Demo

## 🌐 Live Application

https://cloud-video-rag-chatbot.vercel.app/

---

# 🎬 Demonstration Video

▶ **Download / Watch the Demo**

[Cloud Video-RAG Demo](./demo/Cloud-Video-RAG-Demo.mp4)
# 📈 Project Results

- Successfully uploads videos to Amazon S3.
- Automatically extracts audio from uploaded videos.
- Generates accurate transcripts using OpenAI Whisper.
- Produces AI-generated lecture notes.
- Generates comprehensive lecture summaries.
- Extracts timestamp-based transcript segments.
- Creates semantic embeddings using Sentence Transformers.
- Stores embeddings in Qdrant Cloud.
- Retrieves relevant transcript chunks using vector similarity search.
- Provides context-aware responses through Google Gemini 2.5 Flash.
- Delivers an intuitive React-based user interface for seamless interaction.

---

# 📁 Repository Structure

```text
Cloud-Video-RAG-Chatbot
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── routes/
│   ├── utils/
│   ├── metadata/
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── screenshots/
│   ├── dashboard.png
│   ├── upload.png
│   ├── library.png
│   ├── chat.png
│   ├── summary.png
│   └── notes.png
│
├── demo/
│   └── Cloud-Video-RAG-Demo.mp4
│
├── README.md
├── .gitignore
└── LICENSE
|__Project_Report.pdf
```

---

# 🔮 Future Enhancements

- 🌍 Multi-language transcription
- 🎙 Speaker diarization
- 📄 PDF report generation
- 🖼 OCR support for video frames
- 🔐 User authentication and authorization
- 🐳 Docker containerization
- ☸ Kubernetes deployment
- 👥 Multi-user collaboration
- 📱 Mobile-responsive interface
- 📊 Analytics dashboard
- 🎥 Live video streaming support

---

# ⚠️ Project Availability

This project is deployed using **free-tier cloud services** (such as Vercel and other free cloud resources).

As a result:

- The live application may occasionally be unavailable or respond slowly.
- Some cloud services may enter a sleep state after periods of inactivity.
- API quotas and storage limits associated with free-tier accounts may temporarily affect functionality.
- If the live demo is unavailable, please refer to the screenshots and demonstration video included in this repository.

Thank you for your understanding.

---
# 👨‍💻 Author

## Debapriyo Bhar

**B.Sc. Major in Statistics**

Ramakrishna Mission Residential College (Autonomous)

📧 Email

debapriyobhar@gmail.com

💼 LinkedIn

https://www.linkedin.com/in/debapriyo-bhar-5074a6303

🌐 Live Project

https://cloud-video-rag-chatbot.vercel.app/

---

# 🙏 Acknowledgement

I sincerely express my heartfelt gratitude to

**Dr. Chandan Biswas**  
Research Engineer & Product Lead  
IDEAS Technology Innovation Hub (IDEAS-TIH)  
Indian Statistical Institute (ISI), Kolkata

for his continuous guidance, valuable suggestions, encouragement, and support throughout the development of this project.

I also extend my sincere thanks to the IDEAS Technology Innovation Hub, Indian Statistical Institute, my college, and the open-source community for providing the technologies and resources that made this project possible.

---

<p align="center">

⭐ If you found this project useful, please consider giving it a star!

</p>

<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:06B6D4,100:4F46E5&height=120&section=footer"/>
</p>
