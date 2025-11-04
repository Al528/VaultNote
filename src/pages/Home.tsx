import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { db, type Note } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { PlusIcon, TrashIcon, EyeIcon } from "lucide-react";
import { Card, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

const Home = () => {
  const [notes, setNotes] = useState<Note[]>([]);

  // Load all notes from IndexedDB
  async function loadNotes() {
    const data = await db.getAllNotes();
    setNotes(data);
  }

  // Delete a note by ID
  async function handleDelete(id: number) {
    await db.deleteNote(id);
    loadNotes();
  }

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div className="ml-3 mt-3 font-mono">
      <h1 className="text-4xl font-bold mb-4">VaultNote</h1>
      <p className="text-gray-400 mb-6">
        Secure offline notes, right in your browser.
      </p>

      <Button asChild>
        <Link to="/create-note">
          <PlusIcon className="mr-2 w-4 h-4" /> New Note
        </Link>
      </Button>

      {notes.length === 0 ? (
        <p className="mt-6 text-gray-500">No notes yet. Create one!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
          {notes.map((note) => (
            <Card
              key={note.id}
              className="w-64 h-64 flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <CardContent className="pt-4">
                <CardTitle className="text-lg font-semibold truncate">
                  {note.title}
                </CardTitle>
                <p className="text-sm text-gray-500 mt-2 line-clamp-4">
                  {note.content || "No content"}
                </p>
              </CardContent>

              <CardFooter className="flex justify-between">
                <Button variant="outline" asChild>
                  <Link to={`/note/${note.id}`}>
                    <EyeIcon className="w-4 h-4 mr-1" /> View
                  </Link>
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => handleDelete(note.id!)}
                >
                  <TrashIcon className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
