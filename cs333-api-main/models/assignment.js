import mongoose from 'mongoose'
// creates schema for the assignment which has title, courseId, dueDate, completed, notes, and priority
const AssignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  dueDate: {
    type: Date,
    required: true,
  },
  completed: {
    type: Boolean,
    required: true,
    default: false,
  },
  notes: {
    type: String,
    default: '',
  },
  priority: {
  type: String,
  enum: ['low', 'medium', 'high'],
  default: 'medium',
},
}, {
  timestamps: true,
})

export const Assignment = mongoose.model('Assignment', AssignmentSchema)