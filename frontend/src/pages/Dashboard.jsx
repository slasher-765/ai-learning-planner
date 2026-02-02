import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';
import api from '../services/api';

const dashboardStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1f2937;
  }
  
  .dashboard-container {
    min-height: 100vh;
    background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%);
    padding: 2.5rem 1rem;
  }
  
  .dashboard-content {
    max-width: 1152px;
    margin: 0 auto;
  }
  
  .dashboard-header {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
  }
  
  @media (min-width: 640px) {
    .dashboard-header {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }
  
  .header-text h1 {
    font-size: 1.875rem;
    font-weight: 700;
    color: #111827;
    margin-bottom: 0.25rem;
  }
  
  .header-text p {
    color: #6b7280;
    font-size: 0.875rem;
  }
  
  .new-plan-btn {
    padding: 0.625rem 1.25rem;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    border: none;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
    font-size: 0.95rem;
  }
  
  .new-plan-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 35px rgba(59, 130, 246, 0.4);
  }
  
  .search-container {
    margin-bottom: 1.5rem;
  }
  
  .search-input {
    width: 100%;
    max-width: 28rem;
    padding: 0.75rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.75rem;
    font-size: 0.95rem;
    transition: all 0.3s ease;
    background: white;
  }
  
  .search-input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  .loading-text {
    color: #6b7280;
    font-size: 1rem;
    padding: 2rem;
  }
  
  .empty-state {
    text-align: center;
    padding: 5rem 2rem;
    border: 2px dashed #e5e7eb;
    border-radius: 1.5rem;
    background: white;
  }
  
  .empty-state h2 {
    font-size: 1.25rem;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.5rem;
  }
  
  .empty-state p {
    color: #6b7280;
    margin-bottom: 1rem;
    font-size: 0.95rem;
  }
  
  .empty-state button {
    padding: 0.625rem 1.25rem;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    border: none;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }
  
  .empty-state button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
  }
  
  .no-results {
    color: #6b7280;
    padding: 2rem;
    text-align: center;
  }
  
  .plans-grid {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 1.5rem;
  }
  
  @media (min-width: 640px) {
    .plans-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  
  @media (min-width: 1024px) {
    .plans-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  
  .plan-card {
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 1rem;
    padding: 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    animation: fadeInUp 0.4s ease-out both;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .plan-card:hover {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
    border-color: #3b82f6;
  }
  
  .plan-card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
  }
  
  .plan-card h3 {
    font-weight: 600;
    color: #111827;
    font-size: 1rem;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1;
    margin-right: 0.5rem;
  }
  
  .plan-badge {
    font-size: 0.75rem;
    padding: 0.25rem 0.5rem;
    background: #f3f4f6;
    border-radius: 0.375rem;
    color: #374151;
    font-weight: 500;
    white-space: nowrap;
  }
  
  .plan-overview {
    font-size: 0.875rem;
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .plan-date {
    font-size: 0.75rem;
    color: #9ca3af;
  }
`;

export default function Dashboard() {
  const navigate = useNavigate();
  const { addToast, ToastContainer } = useToast();

  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await api.get('/api/plans');
      if (res.data.success) {
        setPlans(res.data.plans || []);
      } else {
        addToast('Failed to fetch plans', 'error');
      }
    } catch {
      addToast('Server error', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredPlans = plans.filter(
    p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.overview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{dashboardStyles}</style>
      <ToastContainer />
      
      <div className="dashboard-container">
        <main className="dashboard-content">
          {/* Header */}
          <div className="dashboard-header">
            <div className="header-text">
              <h1>Study Plans</h1>
              <p>All your personalized learning plans in one place</p>
            </div>

            <button
              onClick={() => navigate('/questionnaire')}
              className="new-plan-btn"
            >
              + New Plan
            </button>
          </div>

          {/* Search */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search plans..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Content */}
          {loading ? (
            <p className="loading-text">Loading plans...</p>
          ) : plans.length === 0 ? (
            <div className="empty-state">
              <h2>No plans yet</h2>
              <p>Create your first AI-powered study plan</p>
              <button onClick={() => navigate('/questionnaire')}>
                Create Plan
              </button>
            </div>
          ) : filteredPlans.length === 0 ? (
            <p className="no-results">No matching plans found</p>
          ) : (
            <div className="plans-grid">
              {filteredPlans.map((plan, index) => (
                <div
                  key={plan._id}
                  onClick={() => navigate('/plan/' + plan._id)}
                  className="plan-card"
                  style={{ animationDelay: (index * 100) + 'ms' }}
                >
                  <div className="plan-card-header">
                    <h3>{plan.title}</h3>
                    <span className="plan-badge">
                      {plan.schedule?.length || 0} days
                    </span>
                  </div>

                  <p className="plan-overview">
                    {plan.overview}
                  </p>

                  <div className="plan-date">
                    Created on {new Date(plan.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
