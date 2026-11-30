import { useState } from 'react'
import { Button } from '../common/Button'

export function CreateCourse({ handleCreateCourse }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#7474ee')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    await handleCreateCourse({ name: name.trim(), color })
    setName('')
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New class name (e.g. CS 333)"
      />
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        title="Pick class color"
      />
      <Button type="submit">Add Class</Button>
    </form>
  )
}