import NoteModel from "./note.model.js";

export default class NoteMongoRepository {
  async save(noteEntity) {
    const note = new NoteModel({
      title: noteEntity.title,
      content: noteEntity.content,
      imageUrl: noteEntity.imageUrl,
      isPrivate: noteEntity.isPrivate,
      password: noteEntity.password,
      userId: noteEntity.userId,
    });
    const savedNote = await note.save();
    return savedNote.toObject();
  }

  async findByUserId(userId) {
    return await NoteModel.find({ userId });
  }

  async findByIdAndUserId(noteId, userId) {
    return await NoteModel.findOne({ _id: noteId, userId });
  }

  async updateByIdAndUserId(noteId, userId, data) {
    return await NoteModel.findOneAndUpdate(
      { _id: noteId, userId },
      { $set: data },
      { new: true, runValidators: true },
    );
  }

  async deleteByIdAndUserId(noteId, userId) {
    return await NoteModel.findOneAndDelete({ _id: noteId, userId });
  }
}
