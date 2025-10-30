import React, { useState, createContext, useContext, useEffect } from 'react';
import { Plus, X, Search, RefreshCw, Clock } from 'lucide-react';

const dashboardConfig = {
  "dashboardTitle": "CNAPP Dashboard",
  "categories": [
    {
      "id": "cspm",
      "title": "CSPM Executive Dashboard",
      "widgets": [
        {
          "id": "cloudAccounts",
          "name": "Cloud Accounts",
          "data": {
            "total": 2,
            "connected": 2,
            "notConnected": 2
          },
          "type": "donutChart",
          "description": "Displays total connected and not connected cloud accounts."
        },
        {
          "id": "cloudAccountRisk",
          "name": "Cloud Account Risk Assessment",
          "data": {
            "total": 9659,
            "failed": 1689,
            "warning": 681,
            "notAvailable": 36,
            "passed": 7253
          },
          "type": "pieChart",
          "description": "Shows cloud account risk distribution."
        }
      ]
    },
    {
      "id": "cwpp",
      "title": "CWPP Dashboard",
      "widgets": [
        {
          "id": "namespaceAlerts",
          "name": "Top 5 Namespace Specific Alerts",
          "data": null,
          "type": "barChart",
          "description": "Shows top namespace alerts (currently no data)."
        },
        {
          "id": "workloadAlerts",
          "name": "Workload Alerts",
          "data": null,
          "type": "barChart",
          "description": "Displays workload alert metrics (no data available)."
        }
      ]
    },
    {
      "id": "registry",
      "title": "Registry Scan",
      "widgets": [
        {
          "id": "imageRisk",
          "name": "Image Risk Assessment",
          "data": {
            "totalVulnerabilities": 1470,
            "critical": 9,
            "high": 150,
            "medium": 700,
            "low": 611
          },
          "type": "progressBar",
          "description": "Displays image vulnerability breakdown by severity."
        },
        {
          "id": "imageSecurity",
          "name": "Image Security Issues",
          "data": {
            "totalImages": 2,
            "critical": 2,
            "high": 2,
            "medium": 0,
            "low": 0
          },
          "type": "progressBar",
          "description": "Shows security issues detected across images."
        }
      ]
    }
  ]
};

const DashboardContext = createContext();

const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};

const DashboardProvider = ({ children }) => {
  const getInitialState = () => {
    const stored = window.dashboardState;
    if (stored) {
      return stored;
    }
    return {
      categories: dashboardConfig.categories.map(cat => ({
        ...cat,
        widgets: cat.widgets.map(w => ({ ...w, checked: true }))
      }))
    };
  };

  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    window.dashboardState = state;
  }, [state]);

  const addWidget = (categoryId, widget) => {
    console.log('Adding widget:', categoryId, widget);
    setState(prev => {
      const newState = {
        ...prev,
        categories: prev.categories.map(cat =>
          cat.id === categoryId
            ? {
                ...cat,
                widgets: [...cat.widgets, { ...widget, checked: true }]
              }
            : cat
        )
      };
      console.log('New state:', newState);
      return newState;
    });
  };

  const removeWidget = (widgetId) => {
    setState(prev => ({
      ...prev,
      categories: prev.categories.map(cat => ({
        ...cat,
        widgets: cat.widgets.filter(w => w.id !== widgetId)
      }))
    }));
  };

  const toggleWidget = (widgetId) => {
    setState(prev => ({
      ...prev,
      categories: prev.categories.map(cat => ({
        ...cat,
        widgets: cat.widgets.map(w =>
          w.id === widgetId ? { ...w, checked: !w.checked } : w
        )
      }))
    }));
  };

  const resetDashboard = () => {
    const initialState = {
      categories: dashboardConfig.categories.map(cat => ({
        ...cat,
        widgets: cat.widgets.map(w => ({ ...w, checked: true }))
      }))
    };
    setState(initialState);
    window.dashboardState = initialState;
  };

  const value = {
    state,
    actions: {
      addWidget,
      removeWidget,
      toggleWidget,
      resetDashboard
    }
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

// Widget Card Component
function WidgetCard({ widget, onRemove }) {
  const renderContent = () => {
    if (!widget.data) {
      return (
        <div className="flex flex-col items-center justify-center text-gray-400 py-8">
          <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
          <p className="text-sm">No Graph data available!</p>
        </div>
      );
    }

    switch (widget.type) {
      case 'donutChart':
        return (
          <div className="flex items-center justify-center gap-8 py-4">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle cx="48" cy="48" r="40" fill="none" stroke="#e5e7eb" strokeWidth="16" />
                <circle cx="48" cy="48" r="40" fill="none" stroke="#3b82f6" strokeWidth="16" strokeDasharray="251" strokeDashoffset="125" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-gray-900">{widget.data.total}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-gray-700">Connected ({widget.data.connected})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <span className="text-gray-700">Not Connected ({widget.data.notConnected})</span>
              </div>
            </div>
          </div>
        );
      
      case 'pieChart':
        return (
          <div className="flex items-center justify-center gap-6 py-4">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="none" stroke="#ef4444" strokeWidth="16" strokeDasharray="352" strokeDashoffset="0" />
                <circle cx="64" cy="64" r="56" fill="none" stroke="#f59e0b" strokeWidth="16" strokeDasharray="352" strokeDashoffset="-60" />
                <circle cx="64" cy="64" r="56" fill="none" stroke="#d1d5db" strokeWidth="16" strokeDasharray="352" strokeDashoffset="-100" />
                <circle cx="64" cy="64" r="56" fill="none" stroke="#10b981" strokeWidth="16" strokeDasharray="352" strokeDashoffset="-110" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xl font-bold text-gray-900">{widget.data.total}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-red-500"></div>
                <span className="text-gray-700">Failed ({widget.data.failed})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-amber-500"></div>
                <span className="text-gray-700">Warning ({widget.data.warning})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-gray-300"></div>
                <span className="text-gray-700">Not available ({widget.data.notAvailable})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-green-500"></div>
                <span className="text-gray-700">Passed ({widget.data.passed})</span>
              </div>
            </div>
          </div>
        );
      
      case 'progressBar':
        const total = widget.data.totalVulnerabilities || widget.data.totalImages;
        return (
          <div className="py-4 px-2">
            <div className="text-2xl font-bold text-gray-900 mb-4">{total}</div>
            <div className="text-xs text-gray-600 mb-3">
              {widget.data.totalVulnerabilities ? 'Total Vulnerabilities' : 'Total Images'}
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
              <div className="h-full flex">
                <div className="bg-red-600" style={{ width: '15%' }}></div>
                <div className="bg-red-400" style={{ width: '15%' }}></div>
                <div className="bg-amber-400" style={{ width: '30%' }}></div>
                <div className="bg-yellow-300" style={{ width: '40%' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-red-600"></div>
                <span className="text-gray-700">Critical ({widget.data.critical})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-red-400"></div>
                <span className="text-gray-700">High ({widget.data.high})</span>
              </div>
            </div>
          </div>
        );
      
      case 'custom':
        return (
          <div className="flex items-center justify-center py-8">
            <p className="text-sm text-gray-600 text-center">{widget.description}</p>
          </div>
        );
      
      default:
        return <p className="text-sm text-gray-600 text-center py-8">{widget.description}</p>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-sm text-gray-900">{widget.name}</h3>
        <button
          onClick={() => onRemove(widget.id)}
          className="text-gray-400 hover:text-gray-600"
        >
          <X size={16} />
        </button>
      </div>
      <div className="min-h-[140px]">
        {renderContent()}
      </div>
    </div>
  );
}

function AddWidgetPlaceholder({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-5 shadow-sm hover:shadow-md hover:border-gray-400 transition-all min-h-[200px] flex flex-col items-center justify-center"
    >
      <Plus size={20} className="text-gray-400 mb-2" />
      <span className="text-sm text-gray-500">Add Widget</span>
    </button>
  );
}

function AddWidgetModal({ isOpen, onClose }) {
  const { state, actions } = useDashboard();
  const [activeTab, setActiveTab] = useState('cspm');
  const [showAddForm, setShowAddForm] = useState(false);
  const [widgetName, setWidgetName] = useState('');
  const [widgetText, setWidgetText] = useState('');

  if (!isOpen) return null;

  const activeCategory = state.categories.find(cat => cat.id === activeTab);
  const tabNames = { cspm: 'CSPM', cwpp: 'CWPP', registry: 'Image' };

  const handleAddCustomWidget = () => {
  if (widgetName.trim() && widgetText.trim()) {
    const newWidget = {
      id: `custom_${Date.now()}`,
      name: widgetName.trim(),
      description: widgetText.trim(),
      data: null,
      type: 'custom',
      checked: true
    };

    actions.addWidget(activeTab, newWidget);
    window.dispatchEvent(new Event("storage"));
    handleClose();
  }
};


  const handleClose = () => {
    setShowAddForm(false);
    setWidgetName('');
    setWidgetText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center px-6 py-4 border-b bg-blue-900 text-white rounded-t-lg">
          <h2 className="text-lg font-semibold">Add Widget</h2>
          <button onClick={handleClose} className="text-white hover:text-gray-200">
            <X size={24} />
          </button>
        </div>

        <div className="px-6 py-4 border-b bg-gray-50">
          <p className="text-sm text-gray-700">
            Personalise your dashboard by adding the following widget
          </p>
        </div>

        <div className="flex border-b bg-white">
          {state.categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                setShowAddForm(false);
              }}
              className={`px-6 py-3 text-sm font-medium transition-all relative ${
                activeTab === cat.id
                  ? 'text-blue-600 bg-white'
                  : 'text-gray-600 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {tabNames[cat.id]}
              {activeTab === cat.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600"></div>
              )}
            </button>
          ))}
          <button className="px-6 py-3 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100">
            Ticket
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 bg-gray-50">
          {!showAddForm ? (
            <div className="space-y-3">
              {activeCategory && activeCategory.widgets.map(widget => (
                <label
                  key={widget.id}
                  className="flex items-start p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm cursor-pointer transition-all"
                >
                  <input
                    type="checkbox"
                    checked={widget.checked}
                    onChange={() => actions.toggleWidget(widget.id)}
                    className="mt-0.5 mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-gray-900">{widget.name}</div>
                  </div>
                </label>
              ))}
              
              <button
                onClick={() => setShowAddForm(true)}
                className="w-full mt-4 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                Add Custom Widget
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => setShowAddForm(false)}
                className="text-sm text-blue-600 hover:text-blue-700 mb-2"
              >
                ← Back to widget list
              </button>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Widget Name
                </label>
                <input
                  type="text"
                  value={widgetName}
                  onChange={(e) => setWidgetName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter widget name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Widget Text
                </label>
                <textarea
                  value={widgetText}
                  onChange={(e) => setWidgetText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows="4"
                  placeholder="Enter widget content"
                />
              </div>
              <button
                onClick={handleAddCustomWidget}
                disabled={!widgetName.trim() || !widgetText.trim()}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add Widget
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-3 px-6 py-4 border-t bg-white rounded-b-lg">
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-medium text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-2.5 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-colors font-medium text-sm"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardContent() {
  const { state, actions } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredCategories = state.categories.map(cat => ({
    ...cat,
    widgets: cat.widgets.filter(w => 
      w.checked && (
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (w.description && w.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    )
  }));

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">Home</span>
              <span className="text-gray-400">›</span>
              <span className="text-blue-600 font-medium">Dashboard V2</span>
            </div>
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search anything..."
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm">
                <div className="w-6 h-6 bg-blue-900 rounded-full flex items-center justify-center text-white">
                  <Clock size={14} />
                </div>
                <span className="font-medium text-gray-900">Last 2 days</span>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">{dashboardConfig.dashboardTitle}</h1>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2"
              >
                Add Widget <Plus size={16} />
              </button>
              <button
                onClick={actions.resetDashboard}
                className="p-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                title="Refresh"
              >
                <RefreshCw size={16} />
              </button>
              <button className="p-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="space-y-8">
          {filteredCategories.map(category => (
            <div key={category.id}>
              <h2 className="text-base font-bold text-gray-900 mb-4">{category.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.widgets.map(widget => (
                  <WidgetCard
                    key={widget.id}
                    widget={widget}
                    onRemove={actions.removeWidget}
                  />
                ))}
                <AddWidgetPlaceholder onClick={() => setIsAddModalOpen(true)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <AddWidgetModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}