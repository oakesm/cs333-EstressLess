import { useCallback, useEffect, useState } from 'react'

import { Todo } from '../Todo/Todo'
import { CreateTodo } from './CreateTodo'
import { CreateCourse } from './CreateCourse'

const Todos = () => {
  const [assignments, setAssignments] = useState([])
  const [courses, setCourses] = useState([])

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

  const handleCreateCourse = useCallback(async (newCourse) => {
    try {
      await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCourse),
      })
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])

  const handleCreateAssignment = useCallback(async (newAssignment) => {
    try {
      await fetch('/api/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAssignment),
      })
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])

  const handleUpdate = useCallback(async (id, updatedFields) => {
    try {
      await fetch(`/api/assignments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      })
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])

  const handleDelete = useCallback(async (id) => {
    try {
      await fetch(`/api/assignments/${id}`, {
        method: 'DELETE',
      })
      await fetchData()
    } catch (error) {
      console.log(error)
    }
  }, [fetchData])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <>
      <CreateCourse handleCreateCourse={handleCreateCourse} />
      <CreateTodo courses={courses} handleCreate={handleCreateAssignment} />
      {assignments.length === 0 && <p>No assignments to display</p>}
      <ul>
        {assignments.map((assignment) => (
          <li key={assignment._id}>
            <Todo
              assignment={assignment}
              handleUpdate={handleUpdate}
              handleDelete={handleDelete}
            />
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos
