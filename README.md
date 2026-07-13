# React User Dashboard

A simple and responsive React dashboard that fetches user data from a public REST API and displays it in a clean table. The project demonstrates API integration, custom hooks, loading/error handling, and separation of concerns.

## 🚀 Features

* Fetches data from a public REST API using **Axios**
* Displays users in a responsive table
* Shows a loading spinner while fetching data
* Displays user-friendly error messages
* Handles empty data gracefully
* Uses a reusable custom hook (`useFetch`)
* Keeps API logic separate from UI components

## 🛠️ Tech Stack

* React
* Axios
* CSS
* JSONPlaceholder API

## 📂 Project Structure

```text
src/
│── hooks/
│   └── useFetch.js
│── App.jsx
│── App.css
│── main.jsx
```

## 📖 How It Works

1. The `App` component calls the `useFetch` custom hook.
2. The hook sends a GET request using Axios.
3. While the request is in progress, a loading spinner is displayed.
4. If the request succeeds, the fetched data is stored in state and displayed in a table.
5. If the request fails, a user-friendly error message is shown.
6. If no data is returned, an empty state message is displayed.

## 📊 Displayed Information

* User ID
* Username
* Email
* Phone Number

## ▶️ Getting Started

### Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/react-user-dashboard.git
```

### Navigate to the project

```bash
cd react-user-dashboard
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

## 🌐 API Used

JSONPlaceholder

https://jsonplaceholder.typicode.com/users

## 📌 Key React Concepts

* Functional Components
* Custom Hooks
* useState
* useEffect
* Async/Await
* Axios
* Conditional Rendering
* List Rendering using `map()`

## 🎯 Learning Outcomes

This project demonstrates:

* Fetching data from REST APIs
* Creating reusable custom hooks
* Separating business logic from UI
* Handling loading, error, and empty states
* Building clean and maintainable React applications

## 📸 Preview
![Users Dashboard](screenshots/preview.png)

## 👩‍💻 Author

**Tooba Hussain**

GitHub: https://github.com/toobahussain
