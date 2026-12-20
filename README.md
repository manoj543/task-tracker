# JavaScript Task Tracker

A small beginner-friendly **vanilla JavaScript** project. It runs in the browser without a framework or build step.

## What it demonstrates

- Variables, arrays, objects, functions and array methods
- DOM selection and rendering
- Event listeners and event delegation
- Form handling and input validation
- ES modules (`import` / `export`)
- Browser storage with `localStorage`
- Basic separation of concerns

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For the best development experience, use VS Code with the **Live Server** extension and choose **Open with Live Server**. ES modules may not work when opening files directly via `file://` in some browsers.

No npm install or build command is required.

## Project structure

```text
javascript-task-tracker/
├── index.html
├── styles.css
├── README.md
└── js/
    ├── app.js          # Connects the UI and application logic
    ├── tasks.js        # Task operations and localStorage
    └── ui.js           # DOM rendering
```

## Push to GitHub

Create an empty repository on GitHub, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Initial JavaScript task tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Try extending it

1. Add task due dates.
2. Add an edit-task feature.
3. Add filters for All, Active and Completed.
4. Add a task counter.
5. Add unit tests for the task functions.
