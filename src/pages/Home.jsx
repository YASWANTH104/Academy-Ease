import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import FilterBar from '../components/FilterBar';
import DatePicker from 'react-datepicker';

const Home = () => {
  const { filteredTasks, addTask } = useTasks();
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState(new Date());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        priority,
        dueDate,
    };

    addTask(newTask);
    setTaskText('');
    setPriority('Medium');
    setDueDate(new Date());
  };

  return (
    <div className="home-container">
      <header>
        <h1>My Todo List</h1>
      </header>

      <form onSubmit={handleSubmit} className="add-task-form">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Add a new task..."
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
        </select>
         <DatePicker selected={dueDate} onChange={(date) => setDueDate(date)} />
        <button type="submit">Add Task</button>
      </form>

      <FilterBar />

      <div className="task-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <p className="no-tasks-message">No tasks found for the selected filter.</p>
        )}
      </div>
    </div>
  );
};

export default Home;