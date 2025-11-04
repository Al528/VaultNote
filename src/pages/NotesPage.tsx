import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../lib/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const NotesPage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  async function addNote() {
    if (!title.trim() || !content.trim()) return;
    await db.createNote(title, content);
    navigate("/"); // redirect to main page after saving
  }

  return (
    <div className="min-h-screen p-8 flex flex-col items-center font-mono">
      <h1 className="text-3xl font-bold mb-6">Create a New Note</h1>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <Textarea
          className="p-2 border rounded h-32"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
        />
        <Button onClick={addNote}>Add</Button>
      </div>
    </div>
  );
};

export default NotesPage;
