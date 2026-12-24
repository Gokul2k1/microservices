
// const { Todo } = require('../models/Todo');
const models = require('../models');
const Todo = models.Todo;
const { where } = require('sequelize');

// Create a Todo
exports.createTodo = async (req, res) => {
  try {
    const { title, description, userId } = req.body;

    if (!title || !title.trim() || userId == null) {
      return res.status(400).json({
        message: 'Title and userId are required'
      });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description,
      userId
    });

    return res.status(201).json({
      message: 'Todo created successfully',
      data: todo
    });
  } catch (error) {
    console.error('Create Todo error:', error);

    return res.status(500).json({
      message: 'Failed to create Todo'
    });
  }
};

// Fetch all Todos
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll({
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      message: 'Todos fetched successfully',
      data: todos
    });
  } catch (error) {
    console.error('Fetch Todos error:', error);

    return res.status(500).json({
      message: 'Failed to fetch Todos'
    });
  }
};

// Fetch a single Todo
exports.getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found'
      });
    }

    return res.status(200).json({
      message: 'Todo fetched successfully',
      data: todo
    });
  } catch (error) {
    console.error('Fetch Todo error:', error);

    return res.status(500).json({
      message: 'Failed to fetch Todo'
    });
  }
};

// Update a Todo
exports.updateTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const allowedFields = ['title', 'description', 'completed'];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'Provide at least one field to update'
      });
    }

    if (
      Object.prototype.hasOwnProperty.call(updates, 'title') &&
      (typeof title !== 'string' || !title.trim())
    ) {
      return res.status(400).json({
        message: 'Title must be a non-empty string'
      });
    }

    if (
      Object.prototype.hasOwnProperty.call(updates, 'description') &&
      description !== null &&
      typeof description !== 'string'
    ) {
      return res.status(400).json({
        message: 'Description must be a string or null'
      });
    }

    if (
      Object.prototype.hasOwnProperty.call(updates, 'completed') &&
      typeof completed !== 'boolean'
    ) {
      return res.status(400).json({
        message: 'Completed must be true or false'
      });
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found'
      });
    }

    await todo.update(updates);

    return res.status(200).json({
      message: 'Todo updated successfully',
      data: todo
    });
  } catch (error) {
    console.error('Update Todo error:', error);

    return res.status(500).json({
      message: 'Failed to update Todo'
    });
  }
};

// Delete a Todo
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found'
      });
    }

    await todo.destroy();

    return res.status(200).json({
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    console.error('Delete Todo error:', error);

    return res.status(500).json({
      message: 'Failed to delete Todo'
    });
  }
};
