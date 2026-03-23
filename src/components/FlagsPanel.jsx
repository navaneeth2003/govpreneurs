import React, { useState } from 'react';
import { AlertCircle, Upload, Sparkles, CheckSquare, CheckCircle2, FileText, Info } from 'lucide-react';
import styles from '../styles/FlagsPanel.module.css';

export default function FlagsPanel({ flags, setFlags }) {
  const unresolvedCount = flags.filter(f => !f.resolved).length;

  const handleResolve = (id) => {
    // In a real app we'd trigger the upload flow or API first
    const newFlags = flags.map(f => f.id === id ? { ...f, resolving: true } : f);
    setFlags(newFlags);

    setTimeout(() => {
      setFlags(prev => prev.map(f => f.id === id ? { ...f, resolving: false, resolved: true } : f));
    }, 1200);
  };

  if (flags.length === 0) return null;

  return (
    <div className={styles.flagsContainer}>
      <div className={styles.flagsHeader}>
        {unresolvedCount > 0 ? (
          <h3 className={styles.headerTitleAmber}>
            <AlertCircle size={16} />
            Almost ready — {unresolvedCount} item{unresolvedCount > 1 ? 's' : ''} need{unresolvedCount === 1 ? 's' : ''} your attention
          </h3>
        ) : (
          <h3 className={styles.headerTitleGreen}>
            <CheckCircle2 size={16} />
            All requirements met. Ready for submission.
          </h3>
        )}
      </div>

      <div className={styles.flagsList}>
        {flags.map(flag => {
          if (flag.resolved) {
            return (
              <div key={flag.id} className={`${styles.flagItem} ${styles.flagResolved}`}>
                <CheckCircle2 size={18} className={styles.resolvedIcon} />
                <span className={styles.resolvedText}>{flag.title} resolved</span>
              </div>
            );
          }

          const isBlue = flag.type === 'compliance';
          const containerClass = isBlue ? styles.flagBlue : styles.flagAmber;

          return (
            <div key={flag.id} className={`${styles.flagItem} ${containerClass} ${flag.resolving ? styles.flagResolving : ''}`}>
              <div className={styles.flagTop}>
                {isBlue ? <Info size={18} className={styles.iconBlue} /> : <AlertCircle size={18} className={styles.iconAmber} />}
                <div className={styles.flagContent}>
                  <h4 className={styles.flagTitle}>{flag.title}</h4>
                  <p className={styles.flagDesc}>{flag.description}</p>
                </div>
              </div>

              <div className={styles.flagActions}>
                {flag.type === 'upload' && (
                  <button className={styles.actionBtnPrimary} onClick={() => handleResolve(flag.id)} disabled={flag.resolving}>
                    <Upload size={14} />
                    {flag.resolving ? 'Uploading...' : 'Upload Document'}
                  </button>
                )}

                {flag.type === 'draft' && (
                  <>
                    <button className={styles.actionBtnSecondary} onClick={() => handleResolve(flag.id)} disabled={flag.resolving}>
                      <Upload size={14} /> Upload existing
                    </button>
                    <button className={styles.actionBtnPrimary} onClick={() => handleResolve(flag.id)} disabled={flag.resolving}>
                      <Sparkles size={14} /> Draft with AI
                    </button>
                  </>
                )}

                {flag.type === 'compliance' && (
                  <button className={styles.actionBtnCheck} onClick={() => handleResolve(flag.id)} disabled={flag.resolving}>
                    <CheckSquare size={14} />
                    {flag.resolving ? 'Confirming...' : 'Mark as reviewed by specialist'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
