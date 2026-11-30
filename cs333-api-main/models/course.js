import mongoose from 'mongoose'
// defines the schema for the course model and assigns a color
const CourseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  color: {
    type: String,
    default: '#3b82f6', // optional default hex color if the user doesn't pick one
  },
}, {
  timestamps: true,
})

export const Course = mongoose.model('Course', CourseSchema)