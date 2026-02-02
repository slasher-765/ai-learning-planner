import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const homeStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  html { scroll-behavior: smooth; }
  
  body { 
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
    color: #1f2937; 
    overflow-x: hidden;
  }
  
  .home-container { 
    min-height: 100vh; 
    background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%);
  }
  
  .home-navbar { 
    position: fixed; 
    top: 0; 
    left: 0;
    right: 0;
    z-index: 1000; 
    background: rgba(255, 255, 255, 0.95); 
    backdrop-filter: blur(20px); 
    border-bottom: 1px solid rgba(226, 232, 240, 0.8);
    transition: all 0.3s ease;
  }
  
  .navbar-scrolled {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
  
  .navbar-content { 
    max-width: 1280px; 
    margin: 0 auto; 
    padding: 1rem 2rem; 
    display: flex; 
    align-items: center; 
    justify-content: space-between; 
  }
  
  .navbar-logo { 
    display: flex; 
    align-items: center; 
    gap: 0.75rem; 
    font-weight: 800; 
    font-size: 1.25rem;
    cursor: pointer;
  }
  
  .navbar-logo-icon {
    width: 2.5rem;
    height: 2.5rem;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
  }
  
  .navbar-logo span { 
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  
  .navbar-buttons { display: flex; gap: 1rem; align-items: center; }
  
  .nav-btn { 
    padding: 0.625rem 1.5rem; 
    border-radius: 0.75rem; 
    transition: all 0.3s ease; 
    border: none; 
    cursor: pointer; 
    font-weight: 600;
    font-size: 0.95rem;
  }
  
  .nav-signin { color: #475569; background: transparent; }
  .nav-signin:hover { color: #1e293b; background: #f1f5f9; }
  .nav-getstarted { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); }
  .nav-getstarted:hover { box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4); transform: translateY(-2px); }
  
  .home-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; padding-top: 5rem; }
  .hero-bg { position: absolute; top: 0; left: 0; right: 0; bottom: 0; overflow: hidden; }
  .hero-blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.3; animation: float 20s ease-in-out infinite; }
  .hero-blob-1 { width: 500px; height: 500px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); top: -100px; right: -100px; }
  .hero-blob-2 { width: 400px; height: 400px; background: linear-gradient(135deg, #ec4899, #8b5cf6); bottom: -100px; left: -100px; animation-delay: 5s; }
  
  @keyframes float {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(30px, -30px) scale(1.1); }
    66% { transform: translate(-20px, 20px) scale(0.9); }
  }
  
  .hero-content { position: relative; max-width: 1280px; margin: 0 auto; padding: 4rem 2rem; text-align: center; z-index: 1; }
  .hero-badge { display: inline-block; background: rgba(255, 255, 255, 0.9); padding: 0.5rem 1.25rem; border-radius: 2rem; font-size: 0.875rem; font-weight: 600; color: #3b82f6; margin-bottom: 2rem; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); animation: fadeInDown 0.8s ease-out; }
  
  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .hero-content h1 { font-size: 3.5rem; font-weight: 900; line-height: 1.1; margin-bottom: 1.5rem; animation: fadeInUp 0.8s ease-out 0.2s both; }
  
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @media (min-width: 768px) {
    .hero-content h1 { font-size: 4.5rem; }
  }
  
  .gradient-text { background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .hero-content p { color: #64748b; max-width: 42rem; margin: 0 auto 3rem; font-size: 1.25rem; line-height: 1.8; animation: fadeInUp 0.8s ease-out 0.4s both; }
  .hero-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; animation: fadeInUp 0.8s ease-out 0.6s both; }
  .hero-btn { padding: 1rem 2rem; border-radius: 0.75rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; border: none; font-size: 1.125rem; }
  .btn-primary { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3); }
  .btn-primary:hover { box-shadow: 0 15px 35px rgba(59, 130, 246, 0.4); transform: translateY(-3px); }
  .btn-secondary { border: 2px solid #e2e8f0; background: white; color: #334155; }
  .btn-secondary:hover { background: #f8fafc; border-color: #cbd5e1; transform: translateY(-2px); }
  
  .features-section { padding: 6rem 2rem; background: white; }
  .features-container { max-width: 1280px; margin: 0 auto; }
  .section-header { text-align: center; margin-bottom: 4rem; }
  .section-subtitle { color: #3b82f6; font-weight: 700; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 1rem; }
  .section-title { font-size: 2.5rem; font-weight: 800; color: #1e293b; margin-bottom: 1rem; }
  
  @media (min-width: 768px) {
    .section-title { font-size: 3.5rem; }
  }
  
  .section-description { color: #64748b; font-size: 1.125rem; max-width: 42rem; margin: 0 auto; line-height: 1.8; }
  .features-scroll-container { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 2rem 0; }
  .features-scroll-container::-webkit-scrollbar { display: none; }
  .features-grid { display: flex; gap: 2rem; min-width: min-content; }
  
  @media (min-width: 1024px) {
    .features-scroll-container { overflow-x: visible; }
    .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
  }
  
  .feature-card { flex: 0 0 320px; background: linear-gradient(135deg, #ffffff, #f8fafc); border-radius: 1.5rem; border: 1px solid #e2e8f0; padding: 2.5rem; transition: all 0.4s ease; scroll-snap-align: start; position: relative; overflow: hidden; }
  
  @media (min-width: 1024px) {
    .feature-card { flex: 1; }
  }
  
  .feature-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899); transform: scaleX(0); transition: transform 0.4s ease; }
  .feature-card:hover::before { transform: scaleX(1); }
  .feature-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12); border-color: #3b82f6; }
  .feature-icon-box { width: 4rem; height: 4rem; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; font-size: 2rem; box-shadow: 0 8px 16px rgba(59, 130, 246, 0.3); transition: all 0.3s ease; }
  .feature-card:hover .feature-icon-box { transform: scale(1.1) rotate(5deg); }
  .feature-title { font-weight: 700; font-size: 1.5rem; margin-bottom: 1rem; color: #1e293b; }
  .feature-desc { color: #64748b; line-height: 1.75; font-size: 1rem; }
  
  .stats-section { padding: 4rem 2rem; background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; }
  .stats-container { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; text-align: center; }
  .stat-item h3 { font-size: 3rem; font-weight: 800; margin-bottom: 0.5rem; }
  .stat-item p { font-size: 1.125rem; opacity: 0.9; }
  
  .creator-section { padding: 6rem 2rem; background: #f8fafc; }
  .creator-container { max-width: 1280px; margin: 0 auto; text-align: center; }
  .creator-content { display: flex; flex-direction: column; align-items: center; }
  .creator-avatar { width: 8rem; height: 8rem; border-radius: 50%; background: linear-gradient(135deg, #fbbf24, #f59e0b); display: flex; align-items: center; justify-content: center; font-size: 3rem; box-shadow: 0 20px 40px rgba(251, 191, 36, 0.3); margin-bottom: 1.5rem; transition: all 0.3s ease; }
  .creator-avatar:hover { transform: scale(1.1) rotate(5deg); }
  .creator-name { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; color: #1e293b; }
  .creator-role { color: #64748b; margin-bottom: 1.5rem; font-size: 1.125rem; }
  .creator-socials { display: flex; gap: 1.5rem; font-size: 1.5rem; }
  .social-link { width: 3rem; height: 3rem; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); transition: all 0.3s ease; cursor: pointer; }
  .social-link:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15); background: linear-gradient(135deg, #3b82f6, #8b5cf6); }
  
  .home-footer { background: #1e293b; color: #94a3b8; text-align: center; padding: 2rem; }
  .home-footer p { margin: 0; }
`;

export default function Home() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => { setScrolled(window.scrollY > 20); };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: '🤖', title: 'AI-Powered Plans', desc: 'Generate intelligent study plans tailored to your learning style, goals, and available time.' },
    { icon: '⚡', title: 'Instant Results', desc: 'Get comprehensive learning roadmaps in seconds. No manual planning or complex setup required.' },
    { icon: '🎯', title: 'Goal Tracking', desc: 'Stay motivated with clear milestones, progress tracking, and personalized recommendations.' },
    { icon: '📚', title: 'Smart Organization', desc: 'Structured lessons, quizzes, and assignments organized for maximum learning efficiency.' },
    { icon: '🔄', title: 'Adaptive Learning', desc: 'Plans that evolve with your progress and adapt to your changing schedule and priorities.' },
    { icon: '✅', title: 'Easy to Use', desc: 'Intuitive interface designed for students, teachers, and lifelong learners of all levels.' }
  ];

  return (
    <>
      <style>{homeStyles}</style>
      <div className="home-container">
        <header className={`home-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
          <div className="navbar-content">
            <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="navbar-logo-icon">🎓</div>
              <span>AI Learning Planner</span>
            </div>
            <div className="navbar-buttons">
              <button onClick={() => navigate('/login')} className="nav-btn nav-signin">Sign In</button>
              <button onClick={() => navigate('/register')} className="nav-btn nav-getstarted">Get Started</button>
            </div>
          </div>
        </header>

        <section className="home-hero">
          <div className="hero-bg">
            <div className="hero-blob hero-blob-1"></div>
            <div className="hero-blob hero-blob-2"></div>
          </div>
          <div className="hero-content">
            <div className="hero-badge">✨ Powered by Advanced AI Technology</div>
            <h1>Build Your Study Plan<br /><span className="gradient-text">Smarter with AI</span></h1>
            <p>Stop guessing what to study. Get structured, personalized learning plans that adapt to your goals, timeline, and learning style—all powered by AI.</p>
            <div className="hero-buttons">
              <button className="hero-btn btn-primary" onClick={() => navigate('/register')}>🚀 Start Learning Free</button>
              <button className="hero-btn btn-secondary" onClick={() => navigate('/login')}>Sign In</button>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="features-container">
            <div className="section-header">
              <div className="section-subtitle">Features</div>
              <h2 className="section-title">Everything You Need to Succeed</h2>
              <p className="section-description">Powerful tools designed to make learning easier, faster, and more effective.</p>
            </div>
            <div className="features-scroll-container">
              <div className="features-grid">
                {features.map((f, i) => (
                  <div key={i} className="feature-card">
                    <div className="feature-icon-box">{f.icon}</div>
                    <h3 className="feature-title">{f.title}</h3>
                    <p className="feature-desc">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-item"><h3>10K+</h3><p>Plans Generated</p></div>
            <div className="stat-item"><h3>98%</h3><p>Success Rate</p></div>
            <div className="stat-item"><h3>5K+</h3><p>Active Learners</p></div>
            <div className="stat-item"><h3>24/7</h3><p>AI Support</p></div>
          </div>
        </section>

        <section className="creator-section">
          <div className="creator-container">
            <div className="section-header">
              <div className="section-subtitle">About</div>
              <h2 className="section-title">Meet the Creator</h2>
            </div>
            <div className="creator-content">
              <div className="creator-avatar">👨‍💻</div>
              <h3 className="creator-name">Shreyash Kumar</h3>
              <p className="creator-role">Full Stack Developer & AI Enthusiast</p>
              <div className="creator-socials">
                <div className="social-link">🐙</div>
                <div className="social-link">💼</div>
                <div className="social-link">✉️</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="home-footer">
          <p>© 2026 AI Learning Planner • Built with ❤️ by Shreyash Kumar • All Rights Reserved</p>
        </footer>
      </div>
    </>
  );
}
