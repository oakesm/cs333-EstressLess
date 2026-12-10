import { useState } from 'react'
import { Button } from '../common/Button'
import { getContrastTextColor } from '../../utils/colors'

export function CreateCourse({
  courses = [],
  handleCreateCourse,
  handleUpdateCourse,
  handleDeleteCourse,
}) {
  const [name, setName] = useState('') // to save data between renders
  const [color, setColor] = useState('#b4b4ff') // default color if course color isn't picked

  // Track which course is currently being edited
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editColor, setEditColor] = useState('#b4b4ff')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    await handleCreateCourse({ name: name.trim(), color })
    setName('')
  }

  const startEdit = (course) => { // edits a course by setting course id, name and color
    setEditingId(course._id)
    setEditName(course.name)
    setEditColor(course.color || '#b4b4ff') 
  }
// saves the edited course
  const saveEdit = async (id) => {
    if (!editName.trim()) return
    await handleUpdateCourse(id, { name: editName.trim(), color: editColor })
    setEditingId(null)
  }

  return (
    <div>
      <form className="course-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)} // sets the name on change
          placeholder="New class name (e.g. CS 333)" // example placeholder
        />
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)} // sets the color on change
          title="Pick class color"
        />
        <Button type="submit">Add Class</Button>
      </form>

{/* Edits courses by course id. Ability to edit name and color and save it */}
      {courses.length > 0 && (
        <div className="course-list">
          {courses.map((course) =>
            editingId === course._id ? (
              <div key={course._id} className="course-chip">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <input
                  type="color"
                  value={editColor}
                  onChange={(e) => setEditColor(e.target.value)}
                />
                <Button className="btn-success" onClick={() => saveEdit(course._id)}>
                  Save
                </Button>
                <Button className="btn-secondary" onClick={() => setEditingId(null)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <div
                    key={course._id}
                    className="course-chip"
                    style={{
                        backgroundColor: course.color,
                        color: getContrastTextColor(course.color),
                    }}
                    >
                <span>{course.name}</span>
                <button type="button" onClick={() => startEdit(course)} title="Edit class">
                  ✎
                </button>
                {/* Confirm before deleting a course as deleting a course deletes all assignments*/}
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete "${course.name}" and all of its assignments?`)) {
                      handleDeleteCourse(course._id)
                    }
                  }}
                  title="Delete class" // x button to delete a course
                > 
                  ×
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  )
}