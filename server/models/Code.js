const mongoose = require('mongoose');

const codeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters'],
    default: ''
  },
  code: {
    type: String,
    required: [true, 'Code is required'],
    default: ''
  },
  language: {
    type: String,
    required: [true, 'Language is required'],
    enum: [
      'javascript', 'python', 'java', 'cpp', 'c', 'csharp', 
      'php', 'ruby', 'go', 'rust', 'swift', 'kotlin', 
      'typescript', 'html', 'css', 'sql', 'bash', 'powershell'
    ],
    default: 'javascript'
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, 'Tag cannot exceed 20 characters']
  }],
  executionHistory: [{
    input: String,
    output: String,
    error: String,
    executionTime: Number,
    memoryUsed: Number,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  lastExecuted: {
    type: Date,
    default: Date.now
  },
  executionCount: {
    type: Number,
    default: 0
  },
  favorite: {
    type: Boolean,
    default: false
  },
  folder: {
    type: String,
    default: 'root'
  }
}, {
  timestamps: true
});

// Index for better query performance
codeSchema.index({ user: 1, createdAt: -1 });
codeSchema.index({ language: 1, isPublic: 1 });
codeSchema.index({ tags: 1 });

// Virtual for formatted creation date
codeSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString();
});

// Method to add execution result
codeSchema.methods.addExecutionResult = function(result) {
  this.executionHistory.push(result);
  this.lastExecuted = new Date();
  this.executionCount += 1;
  return this.save();
};

// Method to get recent executions
codeSchema.methods.getRecentExecutions = function(limit = 5) {
  return this.executionHistory
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit);
};

module.exports = mongoose.model('Code', codeSchema); 