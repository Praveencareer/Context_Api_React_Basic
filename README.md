# React Context API – Global State Management

## 📌 Project Overview

This project demonstrates how to use the **React Context API** for global state management.

Instead of passing data through multiple components using props (Prop Drilling), this project uses `createContext`, `Context.Provider`, and `useContext` to share data between components.

Three reusable Card components display different user details, and each card contains a button that updates a common counter.

## 🎯 Project Objectives

- Understand React Context API.
- Learn how to create context using `createContext()`.
- Share data using `Context.Provider`.
- Access global state using `useContext()`.
- Update state using the `useState()` hook.
- Understand how to avoid Prop Drilling.
- Build reusable React components.

## ⚙️ Technologies Used

- React JS
- JavaScript (ES6)
- JSX
- CSS3
- React Hooks

## 📂 Project Structure

```text
src/
│
├── components/
│   ├── Card.jsx
│   ├── Button.jsx
│   └── Context.jsx
│
├── App.jsx
├── App.css
└── main.jsx
```

## 🚀 Features

- Global counter management using Context API.
- Three reusable Card components.
- Individual buttons share the same counter.
- Clicking any button increments the global counter.
- Dynamic button text using Context API.
- Responsive card layout.
- Hover effects on cards and buttons.

## 🧠 React Concepts Covered

### 1. createContext()

Used to create a context object that allows components to share data without passing props manually.

### 2. Context.Provider

Used to provide global values such as `count`, `setCount`, and `btnName` to child components.

### 3. useContext()

Used to access the context values inside the Button component.

### 4. useState()

Used to maintain and update the counter value.

## 🔄 How It Works

1. The `App` component creates a counter using `useState()`.
2. The `Context.Provider` shares the counter, state updater, and button name.
3. Three Card components are rendered with different names and email addresses.
4. Each Card component contains a reusable Button component.
5. The Button component accesses context values using `useContext()`.
6. When any button is clicked, the global counter increases by 1.
7. The updated counter is displayed in the heading.

## 💻 Installation and Setup

**Step 1: Clone the repository**

```bash
git clone <your-repository-link>
```

**Step 2: Navigate to the project folder**

```bash
cd <project-folder>
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

## 📚 Learning Outcome

Through this project, I learned how to implement React Context API for global state management, share data between nested components, and avoid prop drilling using `createContext()` and `useContext()`.

## Connect

www.linkedin.com/in/praveen-pb

..........
