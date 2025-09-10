const priorityStyles = {
  Critical: {
    backgroundColor: 'rgba(255, 71, 87, 0.2)',
    color: '#ff4757',
    borderColor: '#ff4757',
  },
  High: {
    backgroundColor: 'rgba(255, 165, 2, 0.2)',
    color: '#ffa502',
    borderColor: '#ffa502',
  },
  Medium: {
    backgroundColor: 'rgba(25, 130, 196, 0.2)',
    color: '#1982c4',
    borderColor: '#1982c4',
  },
};

const PriorityBadge = ({ priority }) => {
  const style = priorityStyles[priority] || {};

  return (
    <div className="priority-badge" style={style}>
      <span className="priority-dot" style={{ backgroundColor: style.color }}></span>
      {priority}
    </div>
  );
};

export default PriorityBadge;