
import React from 'react';
import Widget from '../Widget/Widget';
import './CategorySection.css';

const CategorySection = ({ category, onRemoveWidget }) => {
  return (
    <div className="category-section">
      <h2 className="category-title">{category.name}</h2>
      <div className="widgets-container">
        {category.widgets.map(widget => (
          <Widget 
            key={widget.id} 
            widget={widget} 
            categoryId={category.id}
            onRemove={onRemoveWidget}
          />
        ))}
      </div>
    </div>
  );
};

export default CategorySection;