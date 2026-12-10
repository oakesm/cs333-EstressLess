import { useState } from 'react'
import { Button } from '../common/Button'

export function CreateTodo({ courses, handleCreate }) {
  const [title, setTitle] = useState('')
  const [courseId, setCourseId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [notes, setNotes] = useState('')
  const [priority, setPriority] = useState('')
  const [dueTime, setDueTime] = useState('23:59') // default time


  // creates a new assignment and a button to add it
  console.log('Creating new assignment...')
  const handleSubmit = async (e) => {
    e.preventDefault()
    const selectedCourse = courseId || courses[0]?._id
    if (!title.trim() || !selectedCourse || !dueDate) return
const combinedDueDate = new Date(`${dueDate}T${dueTime || '23:59'}`).toISOString()
    await handleCreate({
      title: title.trim(),
      courseId: selectedCourse,
      dueDate: combinedDueDate,
      priority,
      notes: notes.trim(),
      completed: false,
    })
// gives empty values to assignments except for time
    setTitle('')
    setDueDate('')
    setDueTime('23:59')
    setPriority('')
    setNotes('')
  }

  return (
    <form className="assignment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Assignment title"
        required // assignment title required
      />
      <select
        value={courseId || courses[0]?._id || ''}
        onChange={(e) => setCourseId(e.target.value)}
        required // course required
      >
        {courses.length === 0 && <option value="">Add a class first</option>}
        {courses.map((course) => (
          <option key={course._id} value={course._id}>
            {course.name}
          </option>
        ))}
      </select>
       <div className="date-time-row">
     <input // gives date and time for assignments
       type="date"
       value={dueDate}
       onChange={(e) => setDueDate(e.target.value)}
       required 
     />
     <input
       type="time"
       value={dueTime}
       onChange={(e) => setDueTime(e.target.value)}
     />
   </div>
      <select // gives priority options for assignments
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className={priority === '' ? 'select-placeholder' : ''}
      >
        <option value="">Priority (optional)</option>
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>
      <input // lets notes be added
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