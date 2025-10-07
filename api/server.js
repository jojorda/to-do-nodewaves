const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Mock database
let users = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'admin',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    email: 'user@example.com',
    name: 'Regular User',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'user',
    createdAt: new Date().toISOString()
  }
];

let todos = [
  {
    id: '1',
    title: 'Complete project',
    description: 'Finish the todo app project',
    completed: false,
    userId: '1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Review code',
    description: 'Review and test the application',
    completed: true,
    userId: '2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt
    },
    token
  });
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: (users.length + 1).toString(),
    email,
    name,
    password: hashedPassword,
    role: 'user',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      createdAt: newUser.createdAt
    },
    token
  });
});

app.get('/api/auth/profile', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt
  });
});

// Todo routes
app.get('/api/todos', authenticateToken, (req, res) => {
  let userTodos = todos.filter(todo => todo.userId === req.user.id);
  
  // Apply filters
  const { completed, search, sortBy, sortOrder } = req.query;
  
  if (completed !== undefined) {
    userTodos = userTodos.filter(todo => todo.completed === (completed === 'true'));
  }
  
  if (search) {
    userTodos = userTodos.filter(todo => 
      todo.title.toLowerCase().includes(search.toLowerCase()) ||
      (todo.description && todo.description.toLowerCase().includes(search.toLowerCase()))
    );
  }
  
  if (sortBy) {
    userTodos.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }
      
      if (sortOrder === 'desc') {
        return bVal > aVal ? 1 : -1;
      } else {
        return aVal > bVal ? 1 : -1;
      }
    });
  }
  
  res.json(userTodos);
});

app.get('/api/todos/:id', authenticateToken, (req, res) => {
  const todo = todos.find(t => t.id === req.params.id && t.userId === req.user.id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.json(todo);
});

app.post('/api/todos', authenticateToken, (req, res) => {
  const { title, description } = req.body;
  const newTodo = {
    id: (todos.length + 1).toString(),
    title,
    description,
    completed: false,
    userId: req.user.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', authenticateToken, (req, res) => {
  const todo = todos.find(t => t.id === req.params.id && t.userId === req.user.id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  
  const { title, description, completed } = req.body;
  todo.title = title || todo.title;
  todo.description = description !== undefined ? description : todo.description;
  todo.completed = completed !== undefined ? completed : todo.completed;
  todo.updatedAt = new Date().toISOString();
  
  res.json(todo);
});

app.patch('/api/todos/:id/toggle', authenticateToken, (req, res) => {
  const todo = todos.find(t => t.id === req.params.id && t.userId === req.user.id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  
  todo.completed = !todo.completed;
  todo.updatedAt = new Date().toISOString();
  
  res.json(todo);
});

app.delete('/api/todos/:id', authenticateToken, (req, res) => {
  const todoIndex = todos.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (todoIndex === -1) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  
  todos.splice(todoIndex, 1);
  res.status(204).send();
});

// Admin routes
app.get('/api/admin/todos', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  
  let allTodos = todos.map(todo => ({
    ...todo,
    user: users.find(u => u.id === todo.userId)
  }));
  
  // Apply filters
  const { completed, search, sortBy, sortOrder, page = 1, limit = 10 } = req.query;
  
  if (completed !== undefined) {
    allTodos = allTodos.filter(todo => todo.completed === (completed === 'true'));
  }
  
  if (search) {
    allTodos = allTodos.filter(todo => 
      todo.title.toLowerCase().includes(search.toLowerCase()) ||
      (todo.description && todo.description.toLowerCase().includes(search.toLowerCase())) ||
      todo.user.name.toLowerCase().includes(search.toLowerCase()) ||
      todo.user.email.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (sortBy) {
    allTodos.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }
      
      if (sortOrder === 'desc') {
        return bVal > aVal ? 1 : -1;
      } else {
        return aVal > bVal ? 1 : -1;
      }
    });
  }
  
  const total = allTodos.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedTodos = allTodos.slice(startIndex, endIndex);
  
  res.json({
    data: paginatedTodos,
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    totalPages
  });
});

app.get('/api/admin/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  
  const { page = 1, limit = 10 } = req.query;
  const total = users.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedUsers = users.slice(startIndex, endIndex).map(user => ({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt
  }));
  
  res.json({
    data: paginatedUsers,
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    totalPages
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Test credentials:');
  console.log('Admin: admin@example.com / password');
  console.log('User: user@example.com / password');
});
