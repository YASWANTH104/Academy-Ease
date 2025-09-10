import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const FilterBar = () => {
  const { setFilter, filter } = useTasks();
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;

  const handleFilterChange = (type) => {
    setFilter({ type, dates: [] });
  };
  
  const handleDateRangeChange = (update) => {
    setDateRange(update);
    if(update[0] && update[1]) {
         setFilter({ type: 'Custom', dates: update });
    }
  };

  return (
    <div className="filter-bar">
      <h4>Filter Tasks</h4>
      <div className="filters">
        <button onClick={() => handleFilterChange('All')} className={filter.type === 'All' ? 'active' : ''}>All Tasks</button>
        <button onClick={() => handleFilterChange('Today')} className={filter.type === 'Today' ? 'active' : ''}>Today</button>
        <button onClick={() => handleFilterChange('This Week')} className={filter.type === 'This Week' ? 'active' : ''}>This Week</button>
        <div className="date-picker-wrapper">
             <DatePicker
                selectsRange={true}
                startDate={startDate}
                endDate={endDate}
                onChange={handleDateRangeChange}
                isClearable={true}
                placeholderText="Select a date range"
                className={filter.type === 'Custom' ? 'active' : ''}
              />
        </div>
      </div>
    </div>
  );
};

export default FilterBar;