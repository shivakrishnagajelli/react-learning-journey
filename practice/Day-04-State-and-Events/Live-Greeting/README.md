# Live Greeting App

## What I Built
I created a simple React app that takes my name as input and displays a greeting while I type.

## Code Concepts I Learned

### 1. useState()
Used to store the name.

```jsx
const [name, setName] = useState("");
```

- `name` stores the current value.
- `setName` updates the value.
- `""` means the starting value is empty.

### 2. onChange
Used to detect when the user types something.

```jsx
onChange={(event) => setName(event.target.value)}
```

- `event.target` refers to the input.
- `event.target.value` gives the typed text.
- `setName()` updates the state.

### 3. value
```jsx
value={name}
```
Connects the input field with React state.

### 4. Conditional Rendering
```jsx
name === "" ? "Please enter your name" : `Hello, ${name}!`
```

- If the name is empty, show a message.
- Otherwise, display the greeting.

## What I Understood
- `useState` stores data.
- `onChange` gets input from the user.
- `setName()` updates the state.
- React updates the screen automatically when state changes.

## Files
- `LiveGreeting.jsx` – My React code.
- `README.md` – My learning notes.