import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';
import api from '../services/api';

const questionnaireStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1f2937;
  }
  
  .questionnaire-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%);
    position: relative;
  }
  
  .background-decoration {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }
  
  .blob {
    position: absolute;
    border-radius: 50%;
    mix-blend-mode: multiply;
    filter: blur(60px);
    opacity: 0.2;
    animation: blob 7s ease-in-out infinite;
  }
  
  .blob-1 {
    width: 18rem;
    height: 18rem;
    background: #bfdbfe;
    top: 0;
    left: 0;
  }
  
  .blob-2 {
    width: 18rem;
    height: 18rem;
    background: #ddd6fe;
    bottom: 0;
    right: 0;
    animation-delay: 2s;
  }
  
  @keyframes blob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(30px, -50px) scale(1.1); }
    66% { transform: translate(-20px, 20px) scale(0.9); }
  }
  
  .questionnaire-card {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 1.5rem;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
    padding: 3rem 2rem;
    width: 100%;
    max-width: 32rem;
    position: relative;
    z-index: 10;
    animation: scaleIn 0.5s ease-out;
  }
  
  @media (min-width: 640px) {
    .questionnaire-card {
      padding: 3rem;
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  .card-header {
    margin-bottom: 2.5rem;
  }
  
  @media (min-width: 640px) {
    .card-header {
      margin-bottom: 3rem;
    }
  }
  
  .card-title {
    font-size: 1.875rem;
    font-weight: 900;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    margin-bottom: 0.5rem;
    line-height: 1.2;
  }
  
  @media (min-width: 640px) {
    .card-title {
      font-size: 2.25rem;
    }
  }
  
  .card-subtitle {
    color: #6b7280;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
  }
  
  .progress-section {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .progress-bars {
    display: flex;
    gap: 0.5rem;
  }
  
  .progress-bar {
    height: 0.5rem;
    flex: 1;
    border-radius: 9999px;
    transition: all 0.5s ease;
  }
  
  .progress-bar-active {
    background: linear-gradient(90deg, #2563eb, #4f46e5);
  }
  
  .progress-bar-inactive {
    background: #e5e7eb;
  }
  
  .progress-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .progress-step {
    font-size: 0.875rem;
    font-weight: 600;
    color: #6b7280;
  }
  
  .progress-step-number {
    color: #2563eb;
  }
  
  .progress-label {
    font-size: 0.75rem;
    color: #9ca3af;
  }
  
  .form-container {
    margin-top: 2rem;
  }
  
  .form-step {
    animation: fadeIn 0.4s ease-out;
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
  
  .form-label {
    display: block;
    font-size: 1.125rem;
    font-weight: 700;
    color: #111827;
    margin-bottom: 0.75rem;
  }
  
  .form-input {
    width: 100%;
    padding: 0.875rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.75rem;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: white;
  }
  
  .form-input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  .form-textarea {
    width: 100%;
    padding: 0.875rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.75rem;
    font-size: 1rem;
    transition: all 0.3s ease;
    resize: none;
    font-family: inherit;
    background: white;
  }
  
  .form-textarea:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  .form-select {
    width: 100%;
    padding: 0.875rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.75rem;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: white;
    cursor: pointer;
  }
  
  .form-select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  .form-hint {
    font-size: 0.75rem;
    color: #9ca3af;
    margin-top: 0.5rem;
  }
  
  .button-group {
    display: flex;
    gap: 0.75rem;
    padding-top: 1rem;
  }
  
  .btn {
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
    font-size: 1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }
  
  .btn-primary {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    flex: 1;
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
    flex: 1;
  }
  
  .btn-secondary:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    transform: translateY(-2px);
  }
  
  .btn-success {
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    flex: 1;
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
  }
  
  .btn-success:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
  }
  
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .btn:disabled:hover {
    transform: none;
  }
  
  .spinner {
    display: inline-block;
    width: 1rem;
    height: 1rem;
    border: 2px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export default function Questionnaire() {
  const navigate = useNavigate();
  const { addToast, ToastContainer } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    duration: '',
    level: 'beginner',
    goals: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    if (step === 1 && !formData.subject) {
      addToast('Please enter a subject', 'warning');
      return;
    }
    if (step === 2 && !formData.duration) {
      addToast('Please enter a duration', 'warning');
      return;
    }
    if (step === 3 && !formData.goals) {
      addToast('Please enter your learning goals', 'warning');
      return;
    }
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.goals) {
      addToast('Please enter your learning goals', 'warning');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/api/plans/generate', {
        subject: formData.subject,
        duration: parseInt(formData.duration),
        level: formData.level,
        goals: formData.goals,
      });

      if (response.data.success) {
        addToast('Study plan generated successfully!', 'success');
        navigate('/plan/' + response.data.plan.id);
      } else {
        addToast(response.data.message || 'Failed to generate plan', 'error');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Error generating study plan', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{questionnaireStyles}</style>
      <ToastContainer />
      
      <div className="questionnaire-container">
        {/* Background decoration */}
        <div className="background-decoration">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>

        <div className="questionnaire-card">
          {/* Header */}
          <div className="card-header">
            <h1 className="card-title">
              Create Your Study Plan
            </h1>
            <p className="card-subtitle">
              Let's personalize your learning experience
            </p>

            {/* Progress Bar */}
            <div className="progress-section">
              <div className="progress-bars">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={'progress-bar ' + (i <= step ? 'progress-bar-active' : 'progress-bar-inactive')}
                  ></div>
                ))}
              </div>
              <div className="progress-info">
                <p className="progress-step">
                  Step <span className="progress-step-number">{step}</span> of 3
                </p>
                <p className="progress-label">
                  {step === 1 && '📚 Subject'}
                  {step === 2 && '⏱️ Duration & Level'}
                  {step === 3 && '🎯 Goals'}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="form-container">
            {/* Step 1: Subject */}
            {step === 1 && (
              <div className="form-step">
                <div className="form-group">
                  <label className="form-label">
                    What do you want to learn? 🎓
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g., Python, React, Data Science, Machine Learning..."
                    className="form-input"
                    autoFocus
                  />
                  <p className="form-hint">
                    Any subject you'd like to master
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Duration & Level */}
            {step === 2 && (
              <div className="form-step">
                <div className="form-group">
                  <label className="form-label">
                    How many days do you have? ⏱️
                  </label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g., 30"
                    min="1"
                    max="365"
                    className="form-input"
                    autoFocus
                  />
                  <p className="form-hint">
                    Between 1-365 days
                  </p>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    What's your experience level? 📈
                  </label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="beginner">🟢 Beginner - Just starting out</option>
                    <option value="intermediate">🟡 Intermediate - Some experience</option>
                    <option value="advanced">🔴 Advanced - Very experienced</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Goals */}
            {step === 3 && (
              <div className="form-step">
                <div className="form-group">
                  <label className="form-label">
                    What are your learning goals? 🎯
                  </label>
                  <textarea
                    name="goals"
                    value={formData.goals}
                    onChange={handleChange}
                    placeholder="Example: Build a real-world project, understand core concepts, prepare for interviews, etc."
                    rows="6"
                    className="form-textarea"
                    autoFocus
                  />
                  <p className="form-hint">
                    Be specific about what you want to achieve
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="button-group">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={loading}
                  className="btn btn-secondary"
                >
                  <span>←</span> Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-primary"
                >
                  Continue <span>→</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-success"
                >
                  {loading ? (
                    <>
                      <div className="spinner"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <span>✨</span> Generate Plan
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
