import express from 'express'

//import { Todo } from '../models/todos.js'

import { Course } from '../models/course.js'

import { Assignment } from '../models/assignment.js'

const router = express.Router()

// Course Routes

// gets all courses and sorts them by name alphabetically
router.get('/courses', async (req, res) => {
  try {
    const courses = await
  Course.find().sort({ name: 1 })
    res.status(200).json(courses)
  } catch (err) { // catch any errors and return 500 status code if errors are found
    res.status(500).json({ message: err.message })
  }
})

// creates a new course
router.post('/courses', async (req, res) => {
  try {
    const course = await
  Course.create(req.body)
    res.status(201).json(course)
  } catch (err) { // catch any errors and return 400 status code if errors are found (to differentiate from 500 errors)
    res.status(400).json({ message: err.message })
  }
})

// updates a course name or color
router.patch('/courses/:id', async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!updated) {
      return res.status(404).json({ message: 'Course not found' })
    }
    res.status(200).json(updated)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// deletes a course and all assignments with that courseId
router.delete('/courses/:id', async (req, res) => {
  try {
    const deleted = await Course.findByIdAndDelete(req.params.id)
    if (!deleted) {
      return res.status(404).json({ message: 'Course not found' })
    }
    await Assignment.deleteMany({ courseId: req.params.id })
    res.status(200).json({ deletedId: deleted._id })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

  // Assignment Routes

  // get all assignment sorted by due date and includes the course details
  router.get('/assignments', async (req, res) => {
    try {
      const assignments = await Assignment
      .find()
      .sort({ dueDate: 1}) // sort by due date
      .populate('courseId') 
    res.status(200).json(assignments)
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  })

  // creates a new assignment
  router.post('/assignments', async (req, res) => {
    try{
      const assignment = await
      Assignment.create(req.body)
      await assignment.populate('courseId')
      res.status(201).json(assignment)
    } catch (err) {
      res.status(400).json({message: err.message})
    }
})

// updates an assignment or marks it complete
router.patch('/assignments/:id', async (req, res) => {
  try {
    const updated = await Assignment
    .findByIdAndUpdate(req.params.id, req.body, { new: true })
    .populate('courseId')
    if (!updated) {
      return res.status(404).json({ message: 'Assignment not found' })
    }
    res.status(200).json(updated)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/assignments/:id', async (req, res) => {
  try {
    const deleted = await
    Assignment.findByIdAndDelete(req.params.id)
    if (!deleted) {
      return res.status(404).json({ message: 'Assignment not found' })
    }
    res.status(200).json({ deletedId: deleted._id })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }

})
/*
  // POST route to create a new item
router.post('/', async (req, res) => {
  const newTodo = req.body
  const todo = await Todo.create(newTodo)
  res.status(200).send(todo)
})

// GET route to retrieve the _id's of all items
router.get('/', async (req, res) => {
  const todos = await Todo
    .find({},{ _id: 1 }) // find all, but only return the _id's
    .sort({ createdAt: -1 }) // Sort by date desc
  res.send(todos)
})

// GET route to retrieve a specific item
router.get('/:id', async (req, res) => {
  const itemId = req.params.id
  const todo = await Todo.findById(itemId)
  res.status(200).send(todo)
})

// PUT route to update an existing item
router.put('/:id', async (req, res) => {
  const itemId = req.params.id
  await Todo.findByIdAndUpdate(itemId, req.body)
  res.status(201).send()
})

// DELETE route to delete an item
router.delete('/:id', async (req, res) => {
  const itemId = req.params.id
  await Todo.findByIdAndDelete(itemId)
  res.status(201).send()
})

*/

export default router

