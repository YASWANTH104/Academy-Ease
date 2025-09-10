import React, { createContext, useContext, useReducer, useMemo } from 'react';
import { isToday, isThisWeek, isWithinRange } from '../utils/dateUtils';

const TaskContext = createContext();

const initialTasks = [
  { id: 1, text: 'Create project wireframes', priority: 'High', dueDate: new Date() },
  { id: 2, text: 'Setup the React project', priority: 'Critical', dueDate: new Date(new Date().setDate(new Date().getDate() + 1)) },
  { id: 3, text: 'Implement state management', priority: 'Medium', dueDate: new Date(new Date().setDate(new Date().getDate() + 3)) },
];

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };
    case 'DELETE_TASK':
       return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: initialTasks,
    filter: { type: 'All', dates: [] },
  });

  const addTask = (task) => dispatch({ type: 'ADD_TASK', payload: task });
  const updateTask = (task) => dispatch({ type: 'UPDATE_TASK', payload: task });
  const deleteTask = (id) => dispatch({ type: 'DELETE_TASK', payload: id });
  const setFilter = (filter) => dispatch({ type: 'SET_FILTER', payload: filter });

  const filteredTasks = useMemo(() => {
    const { type, dates } = state.filter;
    if (type === 'All') return state.tasks;
    return state.tasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      switch (type) {
        case 'Today':
          return isToday(taskDate);
        case 'This Week':
          return isThisWeek(taskDate);
        case 'Custom':
          const [start, end] = dates;
          if (start && end) {
            return isWithinRange(taskDate, start, end);
          }
          return false;
        default:
          return true;
      }
    });
  }, [state.tasks, state.filter]);

  return (
    <TaskContext.Provider value={{ ...state, addTask, updateTask, deleteTask, setFilter, filteredTasks }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);