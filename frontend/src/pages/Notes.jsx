function Notes() {
  return (
    <div style={{ padding: "30px" }}>

      <h1>Lecture Notes</h1>

      <button>
        Generate Notes
      </button>

      <br /><br />

      <textarea
        rows="15"
        cols="90"
        placeholder="Generated notes will appear here..."
      >
      </textarea>

    </div>
  );
}

export default Notes;