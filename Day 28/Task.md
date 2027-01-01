# Day 28 — Full-Stack Task: Backend API + React Context API

Build a simple full-stack application with a **Backend** and a **Frontend** where data from your backend API is fetched and displayed using the **Context API**.

## Requirements

### 1. Backend
- Create an Express server with a `GET` API endpoint that returns some JSON data (for example: course details, products, or user info).
- Make sure the frontend can request data from this server.

### 2. Frontend
- Set up a **Context** to manage and share the API data across the app.
- Inside the Context, use `useState` and `useEffect` to call your backend API and store the response data.
- Create **3 components**:
  1. `Navbar`
  2. `Sections`
  3. `Footer`
- Render `Navbar`, `Sections`, and `Footer` inside `App`.
- In `Sections`, read the data from the Context and display it on the page.

## Rules

- Do not pass the API data through props — use the Context API only.
- Keep the UI and styling simple.
