import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';
import api from '../services/api';

const planViewStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  body { 
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1f2937;
    background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%);
  }
  
  .planview-container { 
    min-height: 100vh; 
    padding: 2rem 1rem;
  }
  
  .planview-content {
    max-width: 1152px;
    margin: 0 auto;
  }
  
  .loading-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .loading-content {
    text-align: center;
  }
  
  .spinner-wrapper {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 4rem;
    background: #dbeafe;
    border-radius: 50%;
    margin-bottom: 1rem;
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  
  .spinner {
    width: 2rem;
    height: 2rem;
    border: 4px solid #2563eb;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .loading-text {
    color: #4b5563;
    font-size: 1.125rem;
    font-weight: 600;
  }
  
  .not-found-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }
  
  .not-found-card {
    background: white;
    border-radius: 1.5rem;
    padding: 3rem;
    text-align: center;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    max-width: 28rem;
    width: 100%;
  }
  
  .not-found-icon {
    font-size: 4rem;
    margin-bottom: 1.5rem;
  }
  
  .not-found-title {
    font-size: 1.875rem;
    font-weight: 800;
    color: #111827;
    margin-bottom: 1rem;
  }
  
  .not-found-text {
    color: #4b5563;
    margin-bottom: 2rem;
    font-size: 1.125rem;
    line-height: 1.75;
  }
  
  .back-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    border: none;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1rem;
    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
  }
  
  .back-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 35px rgba(59, 130, 246, 0.4);
  }
  
  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: #2563eb;
    font-weight: 600;
    margin-bottom: 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
  }
  
  .back-link:hover {
    color: #1e40af;
    transform: translateX(-0.5rem);
  }
  
  .plan-header {
    margin-bottom: 3rem;
    animation: fadeInUp 0.6s ease-out;
  }
  
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .plan-title {
    font-size: 2.5rem;
    font-weight: 900;
    color: #111827;
    margin-bottom: 1rem;
    line-height: 1.2;
  }
  
  @media (min-width: 640px) {
    .plan-title { font-size: 3rem; }
  }
  
  @media (min-width: 1024px) {
    .plan-title { font-size: 3.75rem; }
  }
  
  .plan-date {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #4b5563;
    font-size: 0.875rem;
  }
  
  @media (min-width: 640px) {
    .plan-date { font-size: 1rem; }
  }
  
  .overview-section {
    background: linear-gradient(135deg, #eff6ff, #e0e7ff);
    border-radius: 1.5rem;
    padding: 2.5rem;
    margin-bottom: 3rem;
    border-left: 4px solid #2563eb;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    animation: fadeInUp 0.6s ease-out 0.2s both;
  }
  
  .overview-content {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .overview-icon {
    font-size: 2.5rem;
    flex-shrink: 0;
  }
  
  .overview-text-wrapper {
    flex: 1;
    min-width: 0;
  }
  
  .overview-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #111827;
    margin-bottom: 1rem;
  }
  
  @media (min-width: 640px) {
    .overview-title { font-size: 1.875rem; }
  }
  
  .overview-text {
    color: #374151;
    font-size: 1rem;
    line-height: 1.75;
  }
  
  @media (min-width: 640px) {
    .overview-text { font-size: 1.125rem; }
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-bottom: 3rem;
    animation: fadeInUp 0.6s ease-out 0.4s both;
  }
  
  @media (min-width: 640px) {
    .stats-grid { grid-template-columns: repeat(4, 1fr); }
  }
  
  .stat-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    border-radius: 1rem;
    padding: 1.5rem 1rem;
    text-align: center;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
  }
  
  .stat-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }
  
  .stat-number {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 0.25rem;
  }
  
  .stat-blue { color: #2563eb; }
  .stat-green { color: #16a34a; }
  .stat-purple { color: #9333ea; }
  .stat-orange { color: #ea580c; }
  
  .stat-label {
    font-size: 0.75rem;
    color: #4b5563;
  }
  
  @media (min-width: 640px) {
    .stat-label { font-size: 0.875rem; }
  }
  
  .journey-section {
    animation: fadeInUp 0.6s ease-out 0.6s both;
  }
  
  .journey-title {
    font-size: 1.875rem;
    font-weight: 800;
    color: #111827;
    margin-bottom: 2.5rem;
  }
  
  @media (min-width: 640px) {
    .journey-title { font-size: 2.25rem; }
  }
  
  .day-cards-container {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  
  .day-card {
    background: white;
    border-radius: 1.5rem;
    overflow: hidden;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    transition: all 0.4s ease;
    animation: scaleIn 0.4s ease-out both;
  }
  
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  
  .day-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15);
  }
  
  .day-card-accent {
    height: 4px;
    background: linear-gradient(90deg, #3b82f6, #8b5cf6, #4f46e5);
  }
  
  .day-card-header {
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    padding: 2rem;
  }
  
  .day-header-content {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }
  
  .day-number-badge {
    width: 3.5rem;
    height: 3.5rem;
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 1.5rem;
    flex-shrink: 0;
  }
  
  @media (min-width: 640px) {
    .day-number-badge {
      width: 4rem;
      height: 4rem;
      font-size: 1.875rem;
    }
  }
  
  .day-header-text {
    flex: 1;
    min-width: 0;
  }
  
  .day-topic {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  @media (min-width: 640px) {
    .day-topic { font-size: 1.5rem; }
  }
  
  .day-progress-text {
    color: #bfdbfe;
    font-size: 0.875rem;
    margin-top: 0.25rem;
  }
  
  .day-card-body {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  
  .task-section, .resource-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .section-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  
  .section-icon {
    font-size: 1.5rem;
  }
  
  @media (min-width: 640px) {
    .section-icon { font-size: 1.875rem; }
  }
  
  .section-title {
    font-size: 1.125rem;
    font-weight: 700;
    color: #111827;
  }
  
  @media (min-width: 640px) {
    .section-title { font-size: 1.25rem; }
  }
  
  .task-content {
    background: linear-gradient(135deg, #f9fafb, #f3f4f6);
    border-radius: 1rem;
    padding: 1.5rem;
    color: #374151;
    line-height: 1.75;
    white-space: pre-line;
    font-size: 0.875rem;
    border: 1px solid #e5e7eb;
  }
  
  @media (min-width: 640px) {
    .task-content { font-size: 1rem; }
  }
  
  .resource-content {
    background: linear-gradient(135deg, #eef2ff, #e0e7ff);
    border-radius: 1rem;
    padding: 1.5rem;
    border: 2px solid #a5b4fc;
    color: #374151;
    line-height: 1.75;
    font-size: 0.875rem;
  }
  
  @media (min-width: 640px) {
    .resource-content { font-size: 1rem; }
  }
  
  .progress-indicator {
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
  }
  
  .progress-bar-bg {
    width: 100%;
    background: #e5e7eb;
    border-radius: 9999px;
    height: 0.5rem;
    overflow: hidden;
  }
  
  .progress-bar-fill {
    background: linear-gradient(90deg, #2563eb, #4f46e5);
    height: 100%;
    border-radius: 9999px;
    transition: width 0.5s ease;
  }
  
  .progress-percentage {
    font-size: 0.75rem;
    color: #4b5563;
    margin-top: 0.5rem;
    text-align: right;
  }
  
  .empty-schedule {
    text-align: center;
    padding: 5rem 2rem;
    background: linear-gradient(135deg, #f9fafb, #f3f4f6);
    border-radius: 1.5rem;
  }
  
  .empty-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  .empty-text {
    color: #4b5563;
    font-size: 1.125rem;
  }
  
  .footer-cta {
    margin-top: 4rem;
    padding: 2.5rem 0;
    border-top: 1px solid #e5e7eb;
    text-align: center;
  }
  
  @media (min-width: 640px) {
    .footer-cta {
      margin-top: 5rem;
      padding: 4rem 0;
    }
  }
  
  .footer-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .footer-title {
    color: #374151;
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  @media (min-width: 640px) {
    .footer-title { font-size: 1.25rem; }
  }
  
  .footer-text {
    color: #4b5563;
    font-size: 0.875rem;
  }
  
  @media (min-width: 640px) {
    .footer-text { font-size: 1rem; }
  }
  
  .footer-buttons {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    justify-content: center;
  }
  
  @media (min-width: 640px) {
    .footer-buttons {
      flex-direction: row;
    }
  }
  
  .btn {
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
    font-size: 1rem;
  }
  
  .btn-primary {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
  }
  
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 35px rgba(59, 130, 246, 0.4);
  }
  
  .btn-secondary {
    background: white;
    color: #374151;
    border: 2px solid #e5e7eb;
  }
  
  .btn-secondary:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    transform: translateY(-2px);
  }
`;

export default function PlanView() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { addToast, ToastContainer } = useToast();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlan();
  }, [planId]);

  const fetchPlan = async () => {
    try {
      const response = await api.get(`/api/plans/${planId}`);
      if (response.data.success) {
        setPlan(response.data.plan);
      } else {
        addToast(response.data.message || 'Failed to fetch plan', 'error');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Error fetching plan', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <style>{planViewStyles}</style>
        <div className="loading-container">
          <div className="loading-content">
            <div className="spinner-wrapper">
              <div className="spinner"></div>
            </div>
            <p className="loading-text">Loading your study plan...</p>
          </div>
        </div>
      </>
    );
  }

  if (!plan) {
    return (
      <>
        <style>{planViewStyles}</style>
        <ToastContainer />
        <div className="not-found-container">
          <div className="not-found-card">
            <div className="not-found-icon">📋</div>
            <h2 className="not-found-title">Plan not found</h2>
            <p className="not-found-text">The study plan you're looking for doesn't exist or has been deleted.</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="back-button"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{planViewStyles}</style>
      <ToastContainer />
      <div className="planview-container">
        <main className="planview-content">
          {/* Header */}
          <div className="plan-header">
            <button
              onClick={() => navigate('/dashboard')}
              className="back-link"
            >
              <span>←</span> Back to Dashboard
            </button>
            <div>
              <h1 className="plan-title">
                {plan.title}
              </h1>
              <p className="plan-date">
                <span>📅</span>
                {new Date(plan.createdAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          {/* Overview Section */}
          <div className="overview-section">
            <div className="overview-content">
              <div className="overview-icon">📖</div>
              <div className="overview-text-wrapper">
                <h2 className="overview-title">
                  Plan Overview
                </h2>
                <p className="overview-text">
                  {plan.overview}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          {plan.schedule && plan.schedule.length > 0 && (
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number stat-blue">
                  {plan.schedule.length}
                </div>
                <div className="stat-label">Days</div>
              </div>
              <div className="stat-card">
                <div className="stat-number stat-green">
                  100%
                </div>
                <div className="stat-label">Coverage</div>
              </div>
              <div className="stat-card">
                <div className="stat-number stat-purple">
                  {Math.ceil(plan.schedule.length / 7)}
                </div>
                <div className="stat-label">Weeks</div>
              </div>
              <div className="stat-card">
                <div className="stat-number stat-orange">
                  ✨
                </div>
                <div className="stat-label">AI Made</div>
              </div>
            </div>
          )}

          {/* Learning Journey */}
          <div className="journey-section">
            <h2 className="journey-title">
              📚 Your Learning Journey
            </h2>
            {plan.schedule && plan.schedule.length > 0 ? (
              <div className="day-cards-container">
                {plan.schedule.map((dayPlan, index) => (
                  <div
                    key={index}
                    style={{
                      animationDelay: `${index * 80}ms`,
                    }}
                    className="day-card"
                  >
                    {/* Day Header */}
                    <div className="day-card-accent"></div>
                    <div className="day-card-header">
                      <div className="day-header-content">
                        <div className="day-number-badge">
                          {dayPlan.day}
                        </div>
                        <div className="day-header-text">
                          <h3 className="day-topic">
                            {dayPlan.topic}
                          </h3>
                          <p className="day-progress-text">Day {dayPlan.day} of {plan.schedule.length}</p>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="day-card-body">
                      {/* Task */}
                      <div className="task-section">
                        <div className="section-header">
                          <span className="section-icon">✅</span>
                          <h4 className="section-title">
                            Today's Task
                          </h4>
                        </div>
                        <div className="task-content">
                          {dayPlan.task}
                        </div>
                      </div>

                      {/* Resource */}
                      <div className="resource-section">
                        <div className="section-header">
                          <span className="section-icon">📚</span>
                          <h4 className="section-title">
                            Recommended Resource
                          </h4>
                        </div>
                        <div className="resource-content">
                          {dayPlan.resource}
                        </div>
                      </div>

                      {/* Progress Indicator */}
                      <div className="progress-indicator">
                        <div className="progress-bar-bg">
                          <div 
                            className="progress-bar-fill"
                            style={{
                              width: `${((index + 1) / plan.schedule.length) * 100}%`
                            }}
                          ></div>
                        </div>
                        <p className="progress-percentage">
                          {Math.round(((index + 1) / plan.schedule.length) * 100)}% Complete
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-schedule">
                <div className="empty-icon">📋</div>
                <p className="empty-text">No schedule available for this plan</p>
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="footer-cta">
            <div className="footer-content">
              <div>
                <p className="footer-title">
                  🎯 Ready to start learning?
                </p>
                <p className="footer-text">
                  Follow each day's task and resource to master your new skill!
                </p>
              </div>
              <div className="footer-buttons">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="btn btn-secondary"
                >
                  ← Dashboard
                </button>
                <button
                  onClick={() => navigate('/questionnaire')}
                  className="btn btn-primary"
                >
                  ✨ Create Another Plan
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
