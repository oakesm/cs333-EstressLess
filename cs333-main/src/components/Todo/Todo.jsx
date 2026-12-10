import { useState } from 'react'
import { TodoInput } from './TodoInput'
import { TodoTitle } from './TodoTitle'
import { TodoCheckbox } from './TodoCheckbox'
import { Button } from '../common/Button'
import { getContrastTextColor } from '../../utils/colors'

// gets date and sets time to 23:59
function toLocalParts(isoString) {
  if (!isoString) return { date: '', time: '23:59' }
  const d = new Date(isoString)
  const pad = (n) => String(n).padStart(2, '0')
  return {
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  }
}

// sets temporary title, priority, notes, due date and time for each assignment
export function Todo({ assignment, handleUpdate, handleDelete }) {
  const [isEdit, setIsEdit] = useState(false)
  const [tempTitle, setTempTitle] = useState(assignment.title) // keep assignment title in state for each time rendered
  const [tempPriority, setTempPriority] = useState(assignment.priority || '') // keep assignment priority in state
  const [tempNotes, setTempNotes] = useState(assignment.notes || '') // keep notes in state
  const initial = toLocalParts(assignment.dueDate)
const [tempDueDate, setTempDueDate] = useState(initial.date) // sets due date in state
const [tempDueTime, setTempDueTime] = useState(initial.time) // sets due time in state

const formattedDate = new Date(assignment.dueDate).toLocaleString(undefined, {
  dateStyle: 'short',
  timeStyle: 'short',
})

  async function handleEditClick() {
  if (isEdit) {
    await handleUpdate(assignment._id, {
      title: tempTitle,
      dueDate: new Date(`${tempDueDate}T${tempDueTime || '23:59'}`).toISOString(),
      priority: tempPriority,
      notes: tempNotes,
    })
  } else {
    const current = toLocalParts(assignment.dueDate)
    setTempTitle(assignment.title)
    setTempDueDate(current.date)
    setTempDueTime(current.time)
    setTempPriority(assignment.priority || '')
    setTempNotes(assignment.notes || '')
  }
  setIsEdit((prev) => !prev)
}

  return (
    <div className="todo">
      <div className="todo__items">
        <TodoCheckbox
          completed={assignment.completed}
          onToggle={() => {
            console.log(
              !assignment.completed ? 'Checked off:' : 'Unchecked:',
              assignment.title // logs when assignments are checked or not
            )
            handleUpdate(assignment._id, { completed: !assignment.completed })
          }}
        />
        {assignment.courseId && (
          <span
            className="course-badge"
            style={{
              backgroundColor: assignment.courseId.color,// gets background of course color
              color: getContrastTextColor(assignment.courseId.color), // gets the contrast text color for easy reading from colors.js
            }}
          >
            {assignment.courseId.name}
          </span>
        )}
        <div className="todo__content">
          {isEdit ? (
            <div className="todo__edit-fields">
              <TodoInput
                title={tempTitle}
                handleInputChange={(e) => setTempTitle(e.target.value)}
              />
              <input
                type="date"
                value={tempDueDate}
                onChange={(e) => setTempDueDate(e.target.value)}
              />
                 <input
             type="time"
             value={tempDueTime}
             onChange={(e) => setTempDueTime(e.target.value)}
           />
              <select
                value={tempPriority}
                onChange={(e) => setTempPriority(e.target.value)} //sets priority for assignment
              > 
                <option value="">No Priority</option>
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <input
                type="text"
                value={tempNotes}
                onChange={(e) => setTempNotes(e.target.value)}
                placeholder="Notes (optional)"
              />
            </div>
          ) : (
            <>
              <TodoTitle title={assignment.title} />
              <div className="todo__meta">
                Due: {formattedDate}
                {assignment.priority && (
                  <>
                    {' · '}
                    <span className={`priority-badge priority-${assignment.priority}`}>
                      {assignment.priority}
                    </span>
                  </>
                )}
              </div>
              {assignment.notes && (
                <div className="todo__notes">{assignment.notes}</div>
              )}
            </>
          )}
        </div>
      </div>
      <div className="todo__buttons">
        <Button
          className={isEdit ? 'btn-success' : 'btn-info'}
          onClick={handleEditClick}
        >
          {isEdit ? 'Submit' : 'Edit'}
        </Button>
        <Button
          className="btn-danger"
          onClick={() => handleDelete(assignment._id)}
          disabled={isEdit}
        >
          Delete
        </Button>
      </div>
      </div>
  )}
      