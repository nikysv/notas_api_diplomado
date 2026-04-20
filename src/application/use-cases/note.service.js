// importante al trabajar con nuestros archivos debemos añadir al final .js requerido para ESM
import NoteEntity from "../../domain/entities/note.entity.js";

export default class NoteService {
  constructor(noteRepository) {
    this.noteRepository = noteRepository;
  }

  async createNote(data) {
    if (!data.title || !data.content) {
      throw new Error("Title and content are required");
    }

    const note = new NoteEntity(data);
    return await this.noteRepository.save(note);
  }

  async getNotesByUserId(userId) {
    return await this.noteRepository.findByUserId(userId);
  }

  async getNoteById(noteId, userId) {
    if (!noteId) throw new Error("Note id is required");

    const note = await this.noteRepository.findByIdAndUserId(noteId, userId);
    if (!note) throw new Error("Note not found");

    return note;
  }

  async updateNote(noteId, userId, data) {
    if (!noteId) throw new Error("Note id is required");

    if (data.title !== undefined && !data.title) {
      throw new Error("Title cannot be empty");
    }

    if (data.content !== undefined && !data.content) {
      throw new Error("Content cannot be empty");
    }

    const updatedNote = await this.noteRepository.updateByIdAndUserId(
      noteId,
      userId,
      data,
    );
    if (!updatedNote) throw new Error("Note not found");

    return updatedNote;
  }

  async deleteNote(noteId, userId) {
    if (!noteId) throw new Error("Note id is required");

    const deletedNote = await this.noteRepository.deleteByIdAndUserId(
      noteId,
      userId,
    );
    if (!deletedNote) throw new Error("Note not found");

    return { message: "Note deleted successfully" };
  }
}
