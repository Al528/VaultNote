import Dexie, { type Table } from "dexie";

export interface Note {
  id?: number;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export class VaultNoteDB extends Dexie {
  notes!: Table<Note, number>;

  constructor() {
    super("VaultNoteDB");
    this.version(1).stores({
      notes: "++id, title, createdAt, updatedAt",
    });
  }

  async createNote(title: string, content: string) {
    const now = Date.now();
    const id = await this.notes.add({
      title,
      content,
      createdAt: now,
      updatedAt: now,
    });
    return id;
  }

  async getAllNotes() {
    return await this.notes.orderBy("updatedAt").reverse().toArray();
  }

  async getNoteById(id: number) {
    return await this.notes.get(id);
  }

  async updateNote(id: number, updates: Partial<Note>) {
    updates.updatedAt = Date.now();
    await this.notes.update(id, updates);
  }

  async deleteNote(id: number) {
    await this.notes.delete(id);
  }
}

export const db = new VaultNoteDB();
