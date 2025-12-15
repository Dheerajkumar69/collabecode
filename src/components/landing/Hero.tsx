'use client';

import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Animated Background */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />
      <div className={styles.glowOrb1} />
      <div className={styles.glowOrb2} />
      <div className={styles.glowOrb3} />
      
      {/* Floating Code Snippets */}
      <div className={styles.floatingCode}>
        <div className={`${styles.codeSnippet} ${styles.snippet1}`}>
          <span className={styles.keyword}>const</span> team = <span className={styles.string}>"connected"</span>;
        </div>
        <div className={`${styles.codeSnippet} ${styles.snippet2}`}>
          <span className={styles.function}>collaborate</span>(<span className={styles.string}>"real-time"</span>);
        </div>
        <div className={`${styles.codeSnippet} ${styles.snippet3}`}>
          <span className={styles.keyword}>await</span> <span className={styles.function}>run</span>(code);
        </div>
      </div>

      {/* Content */}
      <div className={`container ${styles.content} ${isVisible ? styles.visible : ''}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Next-Gen Collaborative Development
        </div>
        
        <h1 className={styles.headline}>
          Code Together.
          <br />
          <span className="text-gradient">Run Instantly.</span>
          <br />
          Collaborate Without Limits.
        </h1>

        <p className={styles.subheadline}>
          A single workspace to write, run, communicate, manage, and document software — in real time.
          <br />
          Your entire team, one powerful platform.
        </p>

        <div className={styles.cta}>
          <a href="/signup" className="btn btn-primary btn-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            Start Collaborating
          </a>
          <a href="#demo" className="btn btn-secondary btn-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Watch Demo
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>10K+</span>
            <span className={styles.statLabel}>Developers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>1M+</span>
            <span className={styles.statLabel}>Collaborations</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>50+</span>
            <span className={styles.statLabel}>Languages</span>
          </div>
        </div>
      </div>

      {/* Terminal Preview */}
      <div className={styles.terminalPreview}>
        <div className={styles.terminalWindow}>
          <div className={styles.terminalHeader}>
            <div className={styles.terminalDots}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
            </div>
            <span className={styles.terminalTitle}>collabecode — project</span>
          </div>
          <div className={styles.terminalBody}>
            <div className={styles.terminalLine}>
              <span className={styles.prompt}>$</span> npm run dev
            </div>
            <div className={styles.terminalLine}>
              <span className={styles.success}>✓</span> Ready in 1.2s
            </div>
            <div className={styles.terminalLine}>
              <span className={styles.info}>▶</span> Local: http://localhost:3000
            </div>
            <div className={styles.terminalLine}>
              <span className={styles.cursor}>_</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel} />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
