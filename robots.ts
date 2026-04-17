@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=JetBrains+Mono:wght@400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* { box-sizing: border-box; padding: 0; margin: 0; }

html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }

body {
  background-color: #020B18;
  color: #E2E8F0;
  font-family: var(--font-body);
  overflow-x: hidden;
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #020B18; }
::-webkit-scrollbar-thumb { background: #1E88E5; border-radius: 2px; }

::selection { background: rgba(30, 136, 229, 0.3); color: #fff; }

.grid-bg {
  background-image: 
    linear-gradient(rgba(30,136,229,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(30,136,229,0.04) 1px, transparent 1px);
  background-size: 60px 60px;
}

.glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.glass-card {
  background: rgba(14, 23, 42, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.gradient-text {
  background: linear-gradient(135deg, #93C5FD 0%, #1E88E5 50%, #E67E22 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.gradient-text-blue {
  background: linear-gradient(135deg, #BAE6FD 0%, #60A5FA 60%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glow-blue { box-shadow: 0 0 40px rgba(30, 136, 229, 0.2); }
.glow-orange { box-shadow: 0 0 30px rgba(230, 126, 34, 0.2); }
.text-glow { text-shadow: 0 0 30px rgba(96, 165, 250, 0.4); }

@keyframes heroGradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.hero-gradient {
  background: linear-gradient(-45deg, #020B18, #061525, #0D2040, #061525, #020B18);
  background-size: 400% 400%;
  animation: heroGradient 15s ease infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.tag-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 9999px;
  background: rgba(30, 136, 229, 0.1);
  border: 1px solid rgba(30, 136, 229, 0.25);
  color: #93C5FD;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #1E88E5;
  color: white;
  font-weight: 600;
  padding: 16px 32px;
  border-radius: 8px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(30, 136, 229, 0.3);
  cursor: pointer;
  border: none;
  font-family: var(--font-body);
  font-size: 0.95rem;
}

.btn-primary:hover {
  background: #2196F3;
  box-shadow: 0 8px 30px rgba(30, 136, 229, 0.45);
  transform: translateY(-2px);
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: rgba(255,255,255,0.75);
  font-weight: 500;
  padding: 15px 31px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 0.95rem;
}

.btn-ghost:hover {
  border-color: rgba(30, 136, 229, 0.4);
  color: white;
  background: rgba(30, 136, 229, 0.06);
}

.input-field {
  width: 100%;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 14px 16px;
  color: white;
  font-family: var(--font-body);
  font-size: 0.95rem;
  transition: all 0.3s ease;
  outline: none;
}

.input-field::placeholder { color: rgba(255,255,255,0.3); }

.input-field:focus {
  border-color: rgba(30, 136, 229, 0.4);
  background: rgba(30, 136, 229, 0.04);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.08);
}

.section-padding { padding: 5rem 0; }
@media (min-width: 768px) { .section-padding { padding: 7rem 0; } }

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

@keyframes pulseGlow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

@keyframes scanLine {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

.animate-float { animation: float 6s ease-in-out infinite; }
.animate-pulse-glow { animation: pulseGlow 3s ease-in-out infinite; }

*:focus-visible { outline: 2px solid rgba(30, 136, 229, 0.5); outline-offset: 3px; }
