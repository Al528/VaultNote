import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db, type Note } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowLeft, TrashIcon } from "lucide-react";

const ViewNote = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [note, setNote] = useState<Note | null>(null);

  useEffect(() => {
    if (!id) return;

    (async () => {
      const data = await db.getNoteById(Number(id));
      if (data) {
        setNote(data);
      } else {
        setNote(null);
      }
    })();
  }, [id]);

  async function handleDelete() {
    if (!id) return;
    await db.deleteNote(Number(id));
    navigate("/");
  }

  if (!note) {
    return (
      <div className="ml-3 mt-3 font-mono">
        <Button variant="outline" onClick={() => navigate("/")}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <p className="mt-6 text-gray-500">Note not found.</p>
      </div>
    );
  }

  return (
    <div className="ml-3 mt-3 font-mono">
      <Button variant="outline" onClick={() => navigate("/")}>
        <ArrowLeft className="mr-2 w-4 h-4" /> Back
      </Button>

      <Card className="w-[90%] sm:w-[600px] mt-6 p-4">
        <CardTitle className="text-2xl font-bold mb-3">{note.title}</CardTitle>

        <CardContent>
          <p className="text-gray-400 whitespace-pre-wrap">{note.content}</p>
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button variant="destructive" onClick={handleDelete}>
            <TrashIcon className="mr-2 w-4 h-4" /> Delete
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ViewNote;
