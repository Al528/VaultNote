import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotesPage from "./pages/NotesPage";
import ViewNote from "./pages/note/ViewNote";

const App = () => {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/create-note" element={<NotesPage />} />
        <Route path="/note/:id" element={<ViewNote />} />
      </Routes>
    </>
  );
};

export default App;
