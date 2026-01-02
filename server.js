// server.js or app.js

// ====================
// 1. Import Dependencies
// ====================
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// ====================
// 2. Initialize Express
// ====================
const app = express();
const PORT = process.env.PORT || 5000;

// ====================
// 3. Middleware Setup
// ====================
// Security headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Handle invalid JSON payloads (body-parser SyntaxError)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('Invalid JSON payload:', err.message);
    return res.status(400).json({ status: 'error', message: 'Invalid JSON payload' });
  }
  next();
});

// Logging middleware
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ====================
// 4. Database Connection
// ====================
// Uncomment and configure your database
/*
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
*/

// ====================
// 5. Routes
// ====================
// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});
//blog model
class Blogs {
  constructor({ title, content, author } = {}) {
    this.title = title;
    this.content = content;
    this.author = author;
    this.createdAt = new Date();
  }
}
// validtate blog model
const joi = require('joi');

const blogSchema = joi.object({
  title: joi.string().min(3).max(100).required(),
  content: joi.string().min(10).required(),
  author: joi.string().min(2).max(100).required()
});

validateBlog= (req, res, next) => {
  const { error } = blogSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ 
      status: 'error', 
      message: error.details[0].message 
    });
  }
  next();
}

// Sample API route
app.post('/api/blogs', validateBlog, (req, res) => {
  
    const postBlog = new Blogs(req.body)

    console.log(postBlog);
  res.status(201).json({ message: 'Blog created successfully',
    data: postBlog 
   });
});



// Validation middleware
const validateId = (req, res, next) => {
    const { id } = req.params;
    const numId = Number(id);
    
    if (isNaN(numId) || numId <= 0 || !Number.isInteger(numId)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid ID. Must be a positive integer.'
        });
    }
    
    req.validatedId = numId;
    next();
};

// Use the middleware
app.get('/api/blogs/:id', validateId, (req, res) => {
    const blogId = req.validatedId; // Already validated and converted
    
    const blogs = [
        { id: 1, title: 'First Blog', content: 'Content A', author: 'Author A' },
        { id: 2, title: 'Second Blog', content: 'Content B', author: 'Author B' },
    ];
    
    const blog = blogs.find(b => b.id === blogId);
    
    if (!blog) {
        return res.status(404).json({ 
            status: 'error', 
            message: 'Blog not found' 
        });
    }
    
    res.status(200).json({ 
        status: 'success', 
        data: blog 
    });
});


// ====================
// 6. Error Handling Middleware
// ====================
// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
  });
});

// Global error handler
// app.use((err, req, res, next) => {
//   console.error(err.stack);
  
//   const statusCode = err.statusCode || 500;
//   const message = err.message || 'Internal Server Error';
  
//   res.status(statusCode).json({
//     status: 'error',
//     message,
//     ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
//   });
// });

// ====================
// 7. Start Server
// ====================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;