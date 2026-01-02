Homework Assignment: Build a Blog Post API with GET and POST Endpoints
Objective:
In this assignment, you will create a simple Blog Post API using Express.js. This API will have two endpoints:

GET to retrieve a blog post by ID.
POST to create a new blog post.
You will implement data validation for the incoming request data and ensure appropriate responses are sent back to the client.

Requirements:'
Blog Post Model:
Create a BlogPost class to represent each blog post.
Each blog post should have the following properties:
title (string, required, minimum length: 3 characters)
content (string, required, minimum length: 10 characters)
author (string, required)
createdAt (timestamp, automatically generated)
API Endpoints:

POST /posts: Create a new blog post.
The request body should include the title, content, and author.
The createdAt field should be automatically generated when creating the post.
Validation:
Ensure the title, content, and author fields are provided.
Validate that the title is at least 3 characters long.
Ensure that content is at least 10 characters long.
If validation fails, respond with a 400 Bad Request and an appropriate error message.
If the request is valid, return a 201 Created response with the newly created post.
GET /posts/:id: Retrieve a blog post by its ID.
If the post with the given ID does not exist, return a 404 Not Found response.
If the post exists, return a 200 OK response with the post details.
Validation & Error Handling:
If required fields are missing or invalid, return 400 Bad Request with a descriptive error message.
Ensure that the server responds with 404 Not Found if the requested post does not exist.
Deliverables:
Source Code: Provide the code for the Express.js server (e.g., app.js or server.js).
README: Include a brief README file explaining how to run your server and test the API.
Testing: Test the endpoints using Postman or cURL, and provide screenshots or documentation showing the results of the tests.
Bonus (Optional):
Implement input sanitization (e.g., strip HTML tags from the content).
Implement a simple in-memory storage for the blog posts (e.g., an array or object) or use a file/database for storage.
Example API Usage:
1. POST /posts (Create a Blog Post):
Request:

POST /posts

{

  "title": "My First Blog Post",

  "content": "This is the content of the blog post. It should be at least 10 characters long.",

  "author": "Hira Hasan"

}



Response:

{

  "message": "Blog post created successfully",

  "post": {

    "id": 1,

    "title": "My First Blog Post",

    "content": "This is the content of the blog post. It should be at least 10 characters long.",

    "author": "Hira Hasan",

    "createdAt": "2023-03-21T15:30:00Z"

  }

}



2. GET /posts/:id (Get a Blog Post by ID):
Request:

GET /posts/1

Response (Post Exists):





{

  "id": 1,

  "title": "My First Blog Post",

  "content": "This is the content of the blog post. It should be at least 10 characters long.",

  "author": "Hira Hasan",

  "createdAt": "2023-03-21T15:30:00Z"

}



Response (Post Not Found):

{

  "error": "Blog post with ID 1 not found"

}



Evaluation Criteria:
Functionality: Does the API correctly handle the creation and retrieval of blog posts?
Validation: Are input data properly validated (e.g., ensuring title, content, and author are provided)?
Error Handling: Are errors handled properly with appropriate status codes and messages?
Code Quality: Is the code well-organized, readable, and maintainable?
Tips for the Assignment:
Use Express's req.body to access the incoming data for the POST request and req.params for the GET request.
In-memory storage: You can use a simple JavaScript object or array to store blog posts for simplicity (no database required for this task).
Time handling: Use new Date() to generate the current timestamp for the createdAt field.
Testing: Ensure to test both endpoints with various valid and invalid data using Postman or similar tools.
This homework assignment will help students practice working with RESTful APIs, data validation, and error handling. It will also reinforce concepts like Express.js routing and working with HTTP methods.