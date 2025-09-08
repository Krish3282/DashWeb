// App.jsx
import React, { useState } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import SearchBar from './components/SearchBar/SearchBar';
import AddWidgetForm from './components/AddWidgetForm/AddWidgetForm';
import './App.css';

function App() {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "CSPM Executive Dashboard",
      widgets: [
        { id: 1, name: "Security Score", content: "Overall security rating: 92%" },
        { id: 2, name: "Compliance Status", content: "85% of policies compliant" },
        { id: 3, name: "Threat Detection", content: "12 new threats detected this week" },
        { id: 4, name: "Incident Response", content: "Average response time: 2.4 hours" }
      ]
    },
    {
      id: 2,
      name: "Security Dashboard",
      widgets: [
        { id: 5, name: "Firewall Status", content: "All firewall rules active" },
        { id: 6, name: "VPN Connections", content: "42 active connections" },
        { id: 7, name: "Access Logs", content: "1,243 access attempts in last 24h" }
      ]
    },
    {
      id: 3,
      name: "Performance Metrics",
      widgets: [
        { id: 8, name: "Uptime", content: "99.98% server uptime" },
        { id: 9, name: "Response Time", content: "Average API response: 124ms" },
        { id: 10, name: "Load Average", content: "CPU load: 42%" }
      ]
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [widgetDensity, setWidgetDensity] = useState('normal');

  const addWidget = (categoryId, widgetName, widgetText) => {
    setCategories(prev => prev.map(category => {
      if (category.id === categoryId) {
        const newWidget = {
          id: Date.now(),
          name: widgetName,
          content: widgetText
        };
        return {
          ...category,
          widgets: [...category.widgets, newWidget]
        };
      }
      return category;
    }));
  };

  const removeWidget = (categoryId, widgetId) => {
    setCategories(prev => prev.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          widgets: category.widgets.filter(widget => widget.id !== widgetId)
        };
      }
      return category;
    }));
  };

  const filteredCategories = categories.map(category => ({
    ...category,
    widgets: category.widgets.filter(widget => 
      widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      widget.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }));

  return (
    <div className="App">
      <header className="app-header">
        <h1>Security Dashboard</h1>
        <div className="header-controls">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <select 
            value={widgetDensity} 
            onChange={(e) => setWidgetDensity(e.target.value)}
            className="density-select"
          >
            <option value="compact">Compact View</option>
            <option value="normal">Normal View</option>
            <option value="spacious">Spacious View</option>
          </select>
          <button 
            className="add-widget-btn"
            onClick={() => setShowAddForm(true)}
          >
            + Add Widget
          </button>
        </div>
      </header>
      
      <Dashboard 
        categories={filteredCategories} 
        onRemoveWidget={removeWidget}
        widgetDensity={widgetDensity}
      />
      
      {showAddForm && (
        <AddWidgetForm 
          categories={categories}
          onAddWidget={addWidget}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}

export default App;