const router = require('express').Router();
const  Note  = require('../../models/Note');
const { authMiddleware } = require('../../utils/auth');

// Apply authMiddleware to all routes in this file
router.use(authMiddleware);

// 1. GET /api/notes - Filter by User ID
router.get('/', async (req, res) => {
  console.log('1. GET route was triggered!');
  try {
    console.log('2. Looking for User ID:', req.user._id); // <--- HEARTBEAT 2
    // Filter: Find only notes where 'user' field matches the logged-in user
    const notes = await Note.find({ user: req.user._id });
    console.log('3. Number of notes found:', notes.length);
   return res.json(notes);
  } catch (err) {
    console.log('ERROR:', err);
    return res.status(500).json(err);
  }
});

// 2. POST /api/notes - Associate User ID
router.post('/', async (req, res) => {
  console.log('--- CREATE NOTE ATTEMPT ---');
  console.log('User from Token:', req.user); // Is this undefined?
  try {
    const note = await Note.create({
      ...req.body,
      user: req.user._id // Manually add the user ID from the middleware
    });
    console.log('Note successfully saved:', note);
    return res.status(201).json(note);
  } catch (err) {
    console.log('CRITICAL ERROR:', err.message);
   return  res.status(400).json(err);
  }
});

// 3. PUT /api/notes/:id - Ownership Check
router.put('/:id', async (req, res) => {
  try {
    // First, find the note to check ownership
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }

    // Check if the note belongs to the user (converting ObjectIDs to strings)
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'User is not authorized to update this note.' });
    }

    // If authorized, proceed with update
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedNote);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 4. DELETE /api/notes/:id - Ownership Check
router.delete('/:id', async (req, res) => {
  try {
    // Find the note that matches the ID AND belongs to the logged-in user
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id 
    });

    // If no note matches BOTH criteria, it either doesn't exist or isn't yours
    if (!note) {
      return res.status(404).json({ message: 'Note not found or unauthorized.' });
    }

    return res.json({ message: 'Note deleted successfully!' });
    
  } catch (err) {
    console.error(err);
    return res.status(500).json(err);
  }
});

module.exports = router;