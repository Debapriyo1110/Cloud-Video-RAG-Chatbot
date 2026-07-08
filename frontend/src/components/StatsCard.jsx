function StatsCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.12)",
        textAlign: "center",
      }}
    >
      <h3 style={{ color: "#555" }}>{title}</h3>

      <h1
        style={{
          color: color,
          fontSize: "45px",
          marginTop: "15px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatsCard;