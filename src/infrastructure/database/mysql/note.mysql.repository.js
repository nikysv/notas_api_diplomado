import NoteModel from "./note.mysql.model.js";

export default class NoteMySQLRepository {
  async save(noteEntity) {
    const note = await NoteModel.create({
      title: noteEntity.title,
      content: noteEntity.content,
      imageUrl: noteEntity.imageUrl,
      isPrivate: noteEntity.isPrivate,
      password: noteEntity.password,
      userId: noteEntity.userId,
    });

    return note.toJSON();
  }

  async findByUserId(userId) {
    return await NoteModel.findAll({ where: { userId } });
  }

  async findByIdAndUserId(noteId, userId) {
    return await NoteModel.findOne({ where: { id: noteId, userId } });
  }

  async updateByIdAndUserId(noteId, userId, data) {
    const note = await NoteModel.findOne({ where: { id: noteId, userId } });
    if (!note) return null;

    await note.update(data);
    return note.toJSON();
  }

  async deleteByIdAndUserId(noteId, userId) {
    const note = await NoteModel.findOne({ where: { id: noteId, userId } });
    if (!note) return null;

    const deletedNote = note.toJSON();
    await note.destroy();
    return deletedNote;
  }
}
