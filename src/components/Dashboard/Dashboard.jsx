import React, { useState } from 'react';
import CategorySection from '../CategorySection/CategorySection';
import './Dashboard.css';

const Dashboard = ({ categories, onRemoveWidget }) => {

    return (
    <div className="dashboard">
      {categories.map(category => (
        <CategorySection 
          key={category.id} 
          category={category} 
          onRemoveWidget={onRemoveWidget}
        />
      ))}
    </div>
  );
};

export default Dashboard;