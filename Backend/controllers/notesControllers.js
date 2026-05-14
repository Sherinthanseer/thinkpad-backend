import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find();

        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller", error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
}

export async function createNote(req, res) {
    try {
       console.log("BODY DATA:", req.body); 

        const { title, content, cat, pinned, date } = req.body;

        const newNote = new Note({
            title,
            content,
            cat,
            pinned,
            date,
        });

        await newNote.save();

        res.status(201).json({
            message: "Note created successfully",
        });
    } catch (error) {
        console.error("Error in createNote controller", error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
}

export async function updateNote(req, res) {
    try {
        const { title, content, cat, pinned, date } = req.body;

        await Note.findByIdAndUpdate(req.params.id, {
            title,
            content,
            cat,
            pinned,
            date,
        });

        res.status(200).json({
            message: "Note updated successfully",
        });
    } catch (error) {
        console.error("Error in updateNote controller", error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
}

export async function deleteNote(req, res) {
    try {
        await Note.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Note deleted successfully!",
        });
    } catch (error) {
        console.error("Error in deleteNote controller", error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
}