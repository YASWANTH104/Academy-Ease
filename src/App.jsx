// src/App.jsx

import React from 'react';
import { TaskProvider } from './context/TaskContext';
import Home from './pages/Home';

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <Home />
      </div>
    </TaskProvider>
  );
}

export default App;