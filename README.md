# Student Task Manager

## Overview

Student Task Manager is a simple web application that allows users to manage daily tasks. It was developed using HTML, CSS, and JavaScript and packaged using Docker.

## Features

- Add new tasks
- Edit tasks
- Delete tasks
- Mark tasks as completed
- Dark mode
- Automatically saves tasks using Local Storage
- Responsive design

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Docker
- Git
- GitHub

## Project Structure

```
student-task-manager/
│
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── README.md
└── .gitignore
```

## Running Locally

Open `index.html` in your browser.

Or use Docker:

```bash
docker build -t student-task-manager .
docker run -d -p 8080:80 student-task-manager
```

Visit:

```
http://localhost:8080
```

## Author

**Alapa Elisha Eligwu**

Department of Computer Science

Level 200L