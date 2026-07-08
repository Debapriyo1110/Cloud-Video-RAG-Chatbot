function Settings() {
  return (
    <div style={{ padding: "30px" }}>

      <h1>Settings</h1>

      <h3>Embedding Model</h3>

      <select>

        <option>
          all-MiniLM-L6-v2
        </option>

      </select>

      <br /><br />

      <h3>LLM</h3>

      <select>

        <option>
          Microsoft Phi-2
        </option>

      </select>

      <br /><br />

      <h3>Vector Database</h3>

      <select>

        <option>
          Qdrant Cloud
        </option>

      </select>

    </div>
  );
}

export default Settings;