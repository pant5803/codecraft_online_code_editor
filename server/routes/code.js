const express = require('express');
const axios = require('axios');
const Code = require('../models/Code');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Language ID mapping for Judge0 API
const languageIds = {
  'javascript': 63,
  'python': 71,
  'java': 62,
  'cpp': 54,
  'c': 50,
  'csharp': 51,
  'php': 68,
  'ruby': 72,
  'go': 60,
  'rust': 73,
  'swift': 83,
  'kotlin': 78,
  'typescript': 74,
  'html': 50,
  'css': 50,
  'sql': 82,
  'bash': 46,
  'powershell': 70
};

// Execute code using Judge0 API
const executeCode = async (sourceCode, language, input = '') => {
  try {
    const languageId = languageIds[language.toLowerCase()];
    if (!languageId) {
      throw new Error('Unsupported programming language');
    }

    // Submit code for execution
    const submitResponse = await axios.post(
      `${process.env.JUDGE0_API_URL}/submissions`,
      {
        source_code: sourceCode,
        language_id: languageId,
        stdin: input
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
          'X-RapidAPI-Host': process.env.RAPIDAPI_HOST
        }
      }
    );

    const token = submitResponse.data.token;

    // Poll for results
    let result;
    for (let i = 0; i < 10; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const getResponse = await axios.get(
        `${process.env.JUDGE0_API_URL}/submissions/${token}`,
        {
          headers: {
            'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
            'X-RapidAPI-Host': process.env.RAPIDAPI_HOST
          }
        }
      );

      result = getResponse.data;
      
      if (result.status.id > 2) { // Status > 2 means processing is complete
        break;
      }
    }

    return {
      output: result.stdout || '',
      error: result.stderr || '',
      executionTime: result.time || 0,
      memoryUsed: result.memory || 0,
      status: result.status.description
    };
  } catch (error) {
    console.error('Code execution error:', error);
    return {
      output: '',
      error: 'Code execution failed. Please try again.',
      executionTime: 0,
      memoryUsed: 0,
      status: 'Error'
    };
  }
};

// Execute code (public endpoint)
router.post('/execute', optionalAuth, async (req, res) => {
  try {
    const { code, language, input } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: 'Code and language are required' });
    }

    const startTime = Date.now();
    const result = await executeCode(code, language, input);
    const totalTime = Date.now() - startTime;

    // Save execution result if user is authenticated
    if (req.user) {
      const executionResult = {
        input: input || '',
        output: result.output,
        error: result.error,
        executionTime: result.executionTime,
        memoryUsed: result.memoryUsed,
        timestamp: new Date()
      };

      // Create or update code snippet
      let codeDoc = await Code.findOne({
        user: req.user._id,
        code: code,
        language: language
      });

      if (!codeDoc) {
        codeDoc = new Code({
          title: `Code Snippet - ${new Date().toLocaleDateString()}`,
          code,
          language,
          user: req.user._id
        });
      }

      await codeDoc.addExecutionResult(executionResult);
    }

    res.json({
      ...result,
      totalTime
    });
  } catch (error) {
    res.status(500).json({ error: 'Code execution failed' });
  }
});

// Save code snippet
router.post('/save', auth, async (req, res) => {
  try {
    const { title, description, code, language, tags, isPublic, folder } = req.body;

    if (!title || !code || !language) {
      return res.status(400).json({ error: 'Title, code, and language are required' });
    }

    const codeDoc = new Code({
      title,
      description: description || '',
      code,
      language,
      tags: tags || [],
      isPublic: isPublic || false,
      folder: folder || 'root',
      user: req.user._id
    });

    await codeDoc.save();

    res.status(201).json({
      message: 'Code saved successfully',
      code: codeDoc
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user's code snippets
router.get('/my-codes', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, folder, language, search } = req.query;
    const skip = (page - 1) * limit;

    let query = { user: req.user._id };

    if (folder && folder !== 'all') {
      query.folder = folder;
    }

    if (language && language !== 'all') {
      query.language = language;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const codes = await Code.find(query)
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('user', 'username avatar');

    const total = await Code.countDocuments(query);

    res.json({
      codes,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get public code snippets
router.get('/public', optionalAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, language, search } = req.query;
    const skip = (page - 1) * limit;

    let query = { isPublic: true };

    if (language && language !== 'all') {
      query.language = language;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const codes = await Code.find(query)
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('user', 'username avatar');

    const total = await Code.countDocuments(query);

    res.json({
      codes,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single code snippet
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const code = await Code.findById(req.params.id)
      .populate('user', 'username avatar');

    if (!code) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    // Check if user can access private code
    if (!code.isPublic && (!req.user || code.user._id.toString() !== req.user._id.toString())) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ code });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update code snippet
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, code, language, tags, isPublic, folder } = req.body;

    const codeDoc = await Code.findById(req.params.id);

    if (!codeDoc) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    if (codeDoc.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Access denied' });
    }

    codeDoc.title = title || codeDoc.title;
    codeDoc.description = description !== undefined ? description : codeDoc.description;
    codeDoc.code = code || codeDoc.code;
    codeDoc.language = language || codeDoc.language;
    codeDoc.tags = tags || codeDoc.tags;
    codeDoc.isPublic = isPublic !== undefined ? isPublic : codeDoc.isPublic;
    codeDoc.folder = folder || codeDoc.folder;

    await codeDoc.save();

    res.json({
      message: 'Code updated successfully',
      code: codeDoc
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete code snippet
router.delete('/:id', auth, async (req, res) => {
  try {
    const codeDoc = await Code.findById(req.params.id);

    if (!codeDoc) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    if (codeDoc.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Access denied' });
    }

    await codeDoc.remove();

    res.json({ message: 'Code deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Toggle favorite
router.patch('/:id/favorite', auth, async (req, res) => {
  try {
    const codeDoc = await Code.findById(req.params.id);

    if (!codeDoc) {
      return res.status(404).json({ error: 'Code snippet not found' });
    }

    if (codeDoc.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Access denied' });
    }

    codeDoc.favorite = !codeDoc.favorite;
    await codeDoc.save();

    res.json({
      message: `Code ${codeDoc.favorite ? 'added to' : 'removed from'} favorites`,
      favorite: codeDoc.favorite
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router; 