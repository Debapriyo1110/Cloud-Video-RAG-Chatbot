function Navbar() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: "300px",
        right: 0,
        height: "80px",
        background: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
        boxSizing: "border-box",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        zIndex: 1000,
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: "40px",
        }}
      >
        Cloud Video-RAG Chatbot
      </h1>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          fontSize: "22px",
        }}
      >
        <span>🔔</span>

        <span>👤 Debapriyo</span>
      </div>
    </div>
  );
}

export default Navbar;