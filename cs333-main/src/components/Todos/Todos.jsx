import { useCallback, useEffect, useState } from 'react'

import { Todo } from '../Todo/Todo'
import { CreateTodo } from './CreateTodo'
import { CreateCourse } from './CreateCourse'

import { launchConfetti } from '../../utils/confetti'

const Todos = () => {
  const [assignments, setAssignments] = useState([])
  const [courses, setCourses] = useState([])
const [selectedCourse, setSelectedCourse] = useState('all')
  const [sortBy, setSortBy] = useState('dueDateAsc')
  const [showCompleted, setShowCompleted] = useState(true)
const [activePage, setActivePage] = useState('upcoming') // 'upcoming' | 'manage'
  // fetches assignments and courses from the backend API
  const fetchData = useCallback(async () => {
    try {
      const [assignmentsRes, coursesRes] = await Promise.all([
        fetch('/api/assignments'),
        fetch('/api/courses'),
      ])
      const assignmentsData = await assignmentsRes.json()
      const coursesData = await coursesRes.json()
      setAssignments(assignmentsData)
      setCourses(coursesData)
    } catch (error) {
      console.log(error)
    }
  }, [])

  // creates a new course using POST
  const handleCreateCourse = useCallback(async (newCourse) => {
    try {
      await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCourse),
      })
      console.log('Added course:', newCourse)
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])

  // creates a new assignment using POST
  const handleCreateAssignment = useCallback(async (newAssignment) => {
    try {
      await fetch('/api/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAssignment),
      })
      console.log('Added assignment:', newAssignment)
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])


  // updates an assignment using PATCH also checks if assignments are completed and launches confetti if all are done
  const handleUpdate = useCallback(async (id, updatedFields) => {
  try {
    if (updatedFields.completed === true) {
      const allOthersDone = assignments.every(
        (a) => a._id === id || a.completed
      )
      if (allOthersDone) {
        launchConfetti()
        console.log('All assignments complete, confetti launched')
      }
    }
    await fetch(`/api/assignments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedFields),
    })
    console.log('Updated assignment:', { id, updatedFields })
    await fetchData()
  } catch (error) {
    console.log(error)
  }
}, [assignments, fetchData])

  // deletes an assignment using DELETE
  const handleDelete = useCallback(async (id) => {
    try {
      await fetch(`/api/assignments/${id}`, {
        method: 'DELETE',
      })
      console.log('Deleted assignment', id)
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])

  // updates a course using PATCH
  const handleUpdateCourse = useCallback(async (id, updatedFields) => {
  try {
    await fetch(`/api/courses/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedFields),
    })
    console.log('Updated course:', { id, updatedFields })
    await fetchData()
  } catch (error) {
    console.log(error)
  }
}, [fetchData])

// deletes a course using DELETE
const handleDeleteCourse = useCallback(async (id) => {
  try {
    await fetch(`/api/courses/${id}`, {
      method: 'DELETE',
    })
    console.log('Deleted course', id)
    await fetchData()
  } catch (error) {
    console.log(error)
  }
}, [fetchData])
  useEffect(() => {
    fetchData()
  }, [fetchData])
const visibleAssignments = assignments
    .filter((a) => {
      if (!showCompleted && a.completed) return false
      if (selectedCourse !== 'all' && a.courseId?._id !== selectedCourse) return false
      return true
    })
    // returns course assignments by filter type
    .sort((a, b) => {
      if (sortBy === 'dueDateAsc') {
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
      if (sortBy === 'dueDateDesc') {
        return new Date(b.dueDate) - new Date(a.dueDate)
      }
      const nameA = a.courseId?.name || ''
      const nameB = b.courseId?.name || ''
      if (sortBy === 'courseAsc') {
        return nameA.localeCompare(nameB) || new Date(a.dueDate) - new Date(b.dueDate)
      }
      if (sortBy === 'courseDesc') {
        return nameB.localeCompare(nameA) || new Date(a.dueDate) - new Date(b.dueDate)
      }
      return 0
    })
  return (
    <>
      <nav className="nav-tabs">
        <button
          type="button"
          className={activePage === 'upcoming' ? 'nav-tab active' : 'nav-tab'}
          onClick={() => setActivePage('upcoming')}
        >
          Upcoming Assignments
        </button>
        <button
          type="button"
          className={activePage === 'manage' ? 'nav-tab active' : 'nav-tab'}
          onClick={() => setActivePage('manage')}
        >
          Add / Edit Classes & Assignments
        </button>
      </nav>

      {activePage === 'manage' ? (
        <div className="manage-page">
          <CreateCourse
            courses={courses}
            handleCreateCourse={handleCreateCourse}
            handleUpdateCourse={handleUpdateCourse}
            handleDeleteCourse={handleDeleteCourse}
          />
          <CreateTodo courses={courses} handleCreate={handleCreateAssignment} />
        </div>
      ) : (
        <div className="upcoming-page">
          <div className="filter-bar">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              <option value="all">All Classes</option>
              {courses.map((course) => (
                <option key={course._id} value={course._id}>
                  {course.name}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="dueDateAsc">Due Date (Soonest first)</option>
              <option value="dueDateDesc">Due Date (Latest first)</option>
              <option value="courseAsc">Class (A → Z)</option>
              <option value="courseDesc">Class (Z → A)</option>
            </select>

            <label className="completed-toggle">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={(e) => setShowCompleted(e.target.checked)}
              />
              Show completed
            </label>
          </div>
{assignments.length > 0 && assignments.every((a) => a.completed) && (
  <div className="celebration-banner">
    🎉 All assignments complete! Time to relax!
  </div>
)}
          {visibleAssignments.length === 0 && <p>No assignments to display</p>}
          <ul>
            {visibleAssignments.map((assignment) => (
              <li key={assignment._id}>
                <Todo
                  assignment={assignment}
                  handleUpdate={handleUpdate}
                  handleDelete={handleDelete}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )}

export default Todos
