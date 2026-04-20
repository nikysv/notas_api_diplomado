export default class NoteController {
  constructor(noteService) {
    this.noteService = noteService;
  }

  handleError = (res, error) => {
    if (error.message === "Note not found") {
      return res.status(404).json({ error: error.message });
    }

    return res.status(400).json({ error: error.message });
  };

  createNote = async (req, res) => {
    const data = req.body;
    if (req.file) data.imageUrl = "/uploads/" + req.file.filename;
    data.userId = "user_123"; //TODO:  LUEGO OBTENER EL USUARIO DE LA SESION O TOKEN
    try {
      const note = await this.noteService.createNote(data);
      res.status(201).json(note); // 201 Created
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  getNotesByUserId = async (req, res) => {
    const userId = "user_123";
    try {
      const notes = await this.noteService.getNotesByUserId(userId);
      res.status(200).json(notes); // 200 OK
    } catch (error) {
      this.handleError(res, error);
    }
  };

  getNoteById = async (req, res) => {
    const userId = "user_123";
    const { id } = req.params;

    try {
      const note = await this.noteService.getNoteById(id, userId);
      res.status(200).json(note);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updateNote = async (req, res) => {
    const userId = "user_123";
    const { id } = req.params;
    const data = req.body;

    if (req.file) data.imageUrl = "/uploads/" + req.file.filename;

    try {
      const updatedNote = await this.noteService.updateNote(id, userId, data);
      res.status(200).json(updatedNote);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  deleteNote = async (req, res) => {
    const userId = "user_123";
    const { id } = req.params;

    try {
      const result = await this.noteService.deleteNote(id, userId);
      res.status(200).json(result);
    } catch (error) {
      this.handleError(res, error);
    }
  };
}
