import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Library from "./pages/Library";
import Chat from "./pages/Chat";
import Summary from "./pages/Summary";
import Notes from "./pages/Notes";
import Processing from "./pages/Processing";
import Settings from "./pages/Settings";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/upload"
          element={<Upload />}
        />

        <Route
          path="/library"
          element={<Library />}
        />

        <Route
          path="/chat"
          element={<Chat />}
        />

        <Route
          path="/summary"
          element={<Summary />}
        />

        <Route
          path="/notes"
          element={<Notes />}
        />

        <Route
          path="/processing"
          element={<Processing />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;