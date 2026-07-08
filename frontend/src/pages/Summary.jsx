function Summary() {
  return (
    <div style={{ padding: "30px" }}>

      <h1>Lecture Summary</h1>

      <button>
        Generate Summary
      </button>

      <br /><br />

      <textarea
        rows="15"
        cols="90"
        placeholder="Summary will appear here..."
      >
      </textarea>

    </div>
  );
}

export default Summary;