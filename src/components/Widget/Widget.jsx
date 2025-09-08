
import React from 'react';
import './Widget.css';

const Widget = ({ widget, categoryId, onRemove }) => {
  const handleRemove = () => {
    onRemove(categoryId, widget.id);
  };

  return (
    <div className="widget">
      <button className="remove-widget-btn" onClick={handleRemove}>×</button>
      <h3 className="widget-title">{widget.name}</h3>
      <div className="widget-content">
        {widget.content}
      </div>
    </div>
  );
};

export default Widget;