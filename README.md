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

This project was developed as part of my academic project under the guidance of

👨‍🏫 **Mentor: [Mentor Name]**

The Cloud Video-RAG Chatbot is an intelligent video understanding platform that combines cloud computing, speech recognition, vector databases, and Large Language Models (LLMs) to enable semantic video search and natural language question answering.

The system automatically processes uploaded videos by generating transcripts, timestamps, notes, summaries, embeddings, and semantic search indices, allowing users to interact with video content through conversational AI.

---

# 🎯 Objectives

- Upload videos securely to AWS S3.
- Extract speech using OpenAI Whisper.
- Generate structured transcripts with timestamps.
- Automatically create notes and summaries.
- Store embeddings in Qdrant Cloud.
- Enable semantic search using Retrieval-Augmented Generation (RAG).
- Answer user questions using Google's Gemini LLM.
- Provide timestamp-based responses for quick navigation.

---

# 🚀 Features

✅ Video Upload

✅ AWS S3 Storage

✅ Audio Extraction

✅ Whisper Speech-to-Text

✅ Timestamp Generation

✅ Automatic Notes

✅ Automatic Summary

✅ Semantic Chunking

✅ Sentence Transformer Embeddings

✅ Qdrant Vector Database

✅ Gemini-powered Chat

✅ Video Library

✅ Cloud Architecture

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
 ┌─────────────────────────────────────┐
 │                                     │
 ▼                                     ▼
AWS S3                          Audio Extraction
 │                                     │
 ▼                                     ▼
Video Storage                  Whisper Transcription
 │                                     │
 └──────────────► Transcript ◄─────────┘
                         │
                         ▼
            Notes & Summary Generation
                         │
                         ▼
                 Text Chunking
                         │
                         ▼
             Sentence Embeddings
                         │
                         ▼
               Qdrant Cloud Vector DB
                         │
                         ▼
             Retrieval-Augmented Search
                         │
                         ▼
                  Gemini 2.5 Flash
                         │
                         ▼
                  Chat Response
```

---

# ⚙️ Technologies Used

## Backend

- FastAPI
- Python
- Uvicorn

## Frontend

- React
- Axios
- Tailwind CSS

## AI & Machine Learning

- OpenAI Whisper
- Sentence Transformers
- Google Gemini 2.5 Flash

## Cloud Services

- Amazon S3
- Qdrant Cloud
- DynamoDB

---

# 📂 Project Workflow

```mermaid
flowchart LR

A[Upload Video]

-->B[AWS S3]

B-->C[Extract Audio]

C-->D[Whisper]

D-->E[Transcript]

E-->F[Generate Notes]

E-->G[Generate Summary]

E-->H[Generate Timestamps]

E-->I[Chunk Text]

I-->J[Sentence Embeddings]

J-->K[Qdrant Cloud]

K-->L[Semantic Search]

L-->M[Gemini LLM]

M-->N[Chat Response]
```

---

# 📊 Functional Modules

## 🎥 Video Upload

Uploads videos to AWS S3 and stores metadata.

---

## 🎤 Speech Recognition

Uses Whisper to generate accurate transcripts.

---

## 📝 Notes Generation

Creates concise lecture or meeting notes.

---

## 📄 Summary Generation

Generates AI-powered summaries automatically.

---

## ⏱ Timestamp Extraction

Maps transcript segments to timestamps.

---

## 🔍 Semantic Search

Uses Sentence Transformers and Qdrant Cloud for similarity search.

---

## 💬 Conversational AI

Uses Retrieval-Augmented Generation with Gemini 2.5 Flash to answer questions.

---

# 📸 Screenshots

## Home Page

![Home](screenshots/home.png)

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

## Notes

![Notes](screenshots/notes.png)

---

## Summary

![Summary](screenshots/summary.png)

---

## Timestamp Viewer

![Timestamp](screenshots/timestamps.png)

---

# 🎬 Demo Video

Watch the complete project demonstration below.

[![Watch Demo](https://img.shields.io/badge/▶-Watch%20Demo-red?style=for-the-badge)](demo/Cloud-Video-RAG-Demo.mp4)

Or watch on YouTube:

https://youtu.be/YOUR_VIDEO_LINK

---

# 📈 Results

✔ Automatic transcript generation

✔ AI-generated notes

✔ AI-generated summaries

✔ Timestamp-based retrieval

✔ Cloud video storage

✔ Semantic search using vector embeddings

✔ Context-aware chatbot responses

---

# 📁 Repository Structure

```text
Cloud-Video-RAG-Chatbot
│
├── backend/
│
├── frontend/
│
├── uploads/
│
├── transcripts/
│
├── notes/
│
├── summary/
│
├── timestamps/
│
├── metadata/
│
├── screenshots/
│
├── demo/
│
└── README.md
```

---

# 🔮 Future Enhancements

- Multi-language transcription
- Speaker diarization
- PDF export
- OCR for videos
- Authentication
- Docker deployment
- Kubernetes deployment
- Multi-user support

---

# 👨‍💻 Author

## Debapriyo Bhar

🎓 B.Sc. Major in Statistics

🏫 Ramakrishna Mission Residential College (Autonomous)

📧 Email:
debapriyobhar@gmail.com

💼 LinkedIn:
https://www.linkedin.com/in/debapriyo-bhar-5074a6303

---

# 🙏 Acknowledgement

I sincerely express my gratitude to

**Mentor:** **[Mentor Name]**

for continuous guidance, valuable suggestions, and encouragement throughout the development of this project.

I also acknowledge the support of my college and the open-source community for providing the tools and libraries used in this work.

---

<p align="center">

⭐ If you found this project useful, please consider giving it a star!

</p>

<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:06B6D4,100:4F46E5&height=120&section=footer"/>
</p>
