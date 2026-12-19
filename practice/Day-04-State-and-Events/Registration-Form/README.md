# Registration Form – React

## Project Overview
A beginner-friendly Registration Form built using React and the `useState` Hook.

This project demonstrates how to capture user input, validate form data, submit a form, and display submitted information.

## Features
- Accepts a user's name.
- Uses controlled input.
- Handles form submission.
- Prevents default page reload.
- Validates empty or whitespace-only input.
- Displays an error message for invalid input.
- Displays the submitted name.
- Clears the input after successful submission.

## React Concepts Learned
1. `useState` – Managing component state.
2. `onChange` – Handling input changes.
3. `onSubmit` – Handling form submission.
4. `event.preventDefault()` – Preventing page reload.
5. `event.target.value` – Reading input values.
6. Controlled Components – Connecting input values to state.
7. Conditional Rendering – Displaying messages based on conditions.
8. `trim()` – Removing surrounding whitespace for validation.
9. `if-else` – Implementing form validation.

## Technologies Used
- React
- JavaScript
- JSX
- Vite

## Project Structure
```text
Registration-Form/
├── RegistrationForm.jsx
└── README.md
```

## How to Run
This component is part of the main Vite React project.

1. Open the main project folder.
2. Run `npm run dev` in the terminal.
3. Import and render this component in `src/App.jsx` to test it.

## Learning Outcome
Learned how to build a basic form in React using state management, controlled inputs, form submission, and validation.