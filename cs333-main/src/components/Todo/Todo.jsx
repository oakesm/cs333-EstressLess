import { useState } from 'react'
import { TodoInput } from './TodoInput'
import { TodoTitle } from './TodoTitle'
import { TodoCheckbox } from './TodoCheckbox'
import { Button } from '../common/Button'

export function Todo({ assignment, handleUpdate, handleDelete }) {
  const [isEdit, setIsEdit] = useState(false)
  const [tempTitle, setTempTitle] = useState(assignment.title)

  const formattedDate = new Date(assignment.dueDate).toLocaleDateString(undefined, {
    timeZone: 'UTC',
  })

  async function handleEditClick() {
    if (isEdit) {
      await handleUpdate(assignment._id, { title: tempTitle })
    }
    setIsEdit((prev) => !prev)
  }


  return (
    <div className="todo">
      <div className="todo__items">
        <TodoCheckbox
          completed={assignment.completed}
          onToggle={() => handleUpdate(assignment._id, { completed: !assignment.completed })}
        />
        {assignment.courseId && (
          <span
            className="course-badge"
            style={{ backgroundColor: assignment.courseId.color }}
          >
            {assignment.courseId.name}
          </span>
        )}
        {isEdit ? (
          <TodoInput
            title={tempTitle}
            handleInputChange={(e) => setTempTitle(e.target.value)}
          />
        ) : (
          <TodoTitle title={`${assignment.title} — Due ${formattedDate}`} />
        )}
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
  )
}