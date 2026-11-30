import { useState } from 'react'
import { Button } from '../common/Button'

export function CreateTodo({ courses, handleCreate }) {
  const [title, setTitle] = useState('')
  const [courseId, setCourseId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [notes, setNotes] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const selectedCourse = courseId || courses[0]?._id
    if (!title.trim() || !selectedCourse || !dueDate) return

    await handleCreate({
      title: title.trim(),
      courseId: selectedCourse,
      dueDate,
      notes: notes.trim(),
      completed: false,
    })

    setTitle('')
    setDueDate('')
    setNotes('')
  }

  return (
    <form className="assignment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Assignment title"
        required
      />
      <select
        value={courseId || courses[0]?._id || ''}
        onChange={(e) => setCourseId(e.target.value)}
        required
      >
        {courses.length === 0 && <option value="">Add a class first</option>}
        {courses.map((course) => (
          <option key={course._id} value={course._id}>
            {course.name}
          </option>
        ))}
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />
      <input
        type="text"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Notes (optional)"
      />
      <Button type="submit" disabled={courses.length === 0}>
        Add Assignment
      </Button>
    </form>
  )
}