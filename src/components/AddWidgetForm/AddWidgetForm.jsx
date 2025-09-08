
import React, { useState } from 'react';
import './AddWidgetForm.css';

const AddWidgetForm = ({ categories, onAddWidget, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [widgetName, setWidgetName] = useState('');
  const [widgetText, setWidgetText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (widgetName.trim() && widgetText.trim()) {
      onAddWidget(parseInt(selectedCategory), widgetName, widgetText);
      setWidgetName('');
      setWidgetText('');
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="add-widget-form">
        <h2>Add New Widget</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="category">Category:</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="widgetName">Widget Name:</label>
            <input
              id="widgetName"
              type="text"
              value={widgetName}
              onChange={(e) => setWidgetName(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="widgetText">Widget Content:</label>
            <textarea
              id="widgetText"
              value={widgetText}
              onChange={(e) => setWidgetText(e.target.value)}
              required
            />
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Add Widget</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWidgetForm;