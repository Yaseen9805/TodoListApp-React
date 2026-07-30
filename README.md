# Todo List App

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)

## Short description

A CRUD todo list app built with React and Vite. Add, view, and manage tasks through a small set of focused components.

## Technologies

React, Vite, JavaScript (ES6+), CSS

## Features

- Add new todos through a dedicated input component
- Display todos as individual cards
- A list component that renders and manages the full set of todos
- Full create, read, update, and delete functionality for tasks

## The process

This was built around three small components with clear responsibilities: an input component for creating todos, a list component for rendering them, and a card component for displaying (and acting on) each individual todo. Splitting things this way made the create/update/delete logic easier to reason about, since each piece only needed to worry about its own part of the UI.

## What I learned

- Structuring a CRUD app into input, list, and item components with clear responsibilities
- Lifting state up to a parent component so the input, list, and individual cards can all stay in sync
- Passing update and delete handlers down as props to individual todo cards
- Setting up a React project from scratch with Vite

## How it can be improved

- Persist todos to local storage or a small backend so they survive a page refresh
- Add the ability to mark todos as complete separately from editing or deleting them
- Add due dates or priority levels to each todo
- Add filtering (all / active / completed)

## How to run the project

1. Clone the repo and run `npm install`
2. Run `npm run dev` to start the Vite dev server
3. Open the local URL shown in the terminal
