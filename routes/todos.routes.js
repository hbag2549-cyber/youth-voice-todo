const express = require('express');
const Todo = require('../models/Todo');
const { protect } = require('../middleware/auth');
const router = express.Router();

// Get all todos for user
router.get('/', protect, async (req, res) => {
  try {
    const { completed, priority, sort = '-createdAt', page = 1, limit = 20 } = req.query;
    const query = { user: req.user._id };
    
    if (completed !== undefined) query.completed = completed === 'true';
    if (priority) query.priority = priority;

    const todos = await Todo.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Todo.countDocuments(query);

    res.status(200).json({
      message: '할 일 조회 성공',
      data: todos,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({ message: '할 일 조회 중 오류' });
  }
});

// Get todo by ID
router.get('/:id', protect, async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: '할 일을 찾을 수 없습니다' });
    res.status(200).json({ message: '할 일 조회 성공', data: todo });
  } catch (error) {
    res.status(500).json({ message: '할 일 조회 중 오류' });
  }
});

// Create todo
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, priority, category, dueDate, tags } = req.body;
    
    if (!title) return res.status(400).json({ message: '할 일을 입력하세요' });

    const todo = new Todo({
      title,
      description,
      priority: priority || 'medium',
      category,
      dueDate,
      tags: tags || [],
      user: req.user._id
    });

    await todo.save();
    res.status(201).json({ message: '할 일 생성 성공', data: todo });
  } catch (error) {
    res.status(500).json({ message: '할 일 생성 중 오류' });
  }
});

// Update todo
router.put('/:id', protect, async (req, res) => {
  try {
    let todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: '할 일을 찾을 수 없습니다' });

    const { title, description, completed, priority, category, dueDate, tags } = req.body;
    
    if (title) todo.title = title;
    if (description) todo.description = description;
    if (completed !== undefined) {
      todo.completed = completed;
      if (completed) todo.completedAt = new Date();
    }
    if (priority) todo.priority = priority;
    if (category) todo.category = category;
    if (dueDate) todo.dueDate = dueDate;
    if (tags) todo.tags = tags;

    await todo.save();
    res.status(200).json({ message: '할 일 업데이트 성공', data: todo });
  } catch (error) {
    res.status(500).json({ message: '할 일 업데이트 중 오류' });
  }
});

// Delete todo
router.delete('/:id', protect, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: '할 일을 찾을 수 없습니다' });
    res.status(200).json({ message: '할 일 삭제 성공' });
  } catch (error) {
    res.status(500).json({ message: '할 일 삭제 중 오류' });
  }
});

// Bulk operations
router.post('/bulk/complete', protect, async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids)) return res.status(400).json({ message: 'ID 배열을 제공하세요' });

    await Todo.updateMany(
      { _id: { $in: ids }, user: req.user._id },
      { completed: true, completedAt: new Date() }
    );

    res.status(200).json({ message: '일괄 완료 성공' });
  } catch (error) {
    res.status(500).json({ message: '일괄 완료 중 오류' });
  }
});

router.post('/bulk/delete', protect, async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids)) return res.status(400).json({ message: 'ID 배열을 제공하세요' });

    await Todo.deleteMany({ _id: { $in: ids }, user: req.user._id });
    res.status(200).json({ message: '일괄 삭제 성공' });
  } catch (error) {
    res.status(500).json({ message: '일괄 삭제 중 오류' });
  }
});

module.exports = router;
