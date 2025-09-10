# React Todo App Enhancement

This project is an enhanced version of a basic Todo application, built with React. It includes advanced features like task priorities and date-based filtering.

## Features

-   **Add, Delete, and Update Tasks**: Core functionality for managing your tasks.
-   **Task Priorities**: Assign a priority level (`Critical`, `High`, `Medium`) to each task, displayed with a colored badge.
-   **Date-Based Filtering**: Filter tasks to see what is due:
    -   All Tasks (Default)
    -   Today
    -   This Week
    -   Custom Date Range

## Tech Stack

-   **React**: For building the user interface.
-   **React Context API**: For efficient and clean state management across the application.
-   **react-datepicker**: For the custom date range selection UI.
-   **Vite**: For a fast development environment.

## Project Structure

The project follows a modular structure for better organization and scalability:

src/
├── components/     # Reusable UI components (TaskCard, FilterBar, etc.)
├── context/        # React Context for global state management (TaskContext)
├── pages/          # Main application pages (Home)
├── utils/          # Utility functions (date helpers)
└── ...             # Other standard React files

## Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Installation & Running

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd todo-evaluation-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Running Tests

To run the basic unit tests for the utility functions:
```bash
npm test