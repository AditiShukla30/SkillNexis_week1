
const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const authMiddleware = require('../middleware/authMiddleware');

// Apply JWT authentication to all note routes
router.use(authMiddleware);

// Create Note
router.post('/', async (req, res) => {
    try {
        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            user: req.user.id
        });

        res.status(201).json(note);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Notes
router.get('/', async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id });
        res.json(notes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Note
router.put('/:id', async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            {
                title: req.body.title,
                content: req.body.content
            },
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            });
        }

        res.json(note);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Note
router.delete('/:id', async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            });
        }

        res.json({
            message: 'Note deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
