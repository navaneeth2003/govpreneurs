import React from 'react';
import { Save, FileText, ChevronLeft, Download, Menu, ShieldCheck } from 'lucide-react';
import styles from '../styles/Header.module.css';

export default function Header({ mode, setMode, contract, flags, addToast }) {
  const isPreview = mode === 'preview';
  const unresolvedFlags = flags.filter(f => !f.resolved).length;
  const isSubmitLocked = unresolvedFlags > 0;
  
  const progressPercent = Math.round((contract.sectionsComplete / contract.totalSections) * 100);

  const handleSaveDraft = () => {
    if(addToast) addToast("Draft saved securely");
  };

  const handleDownload = () => {
    if(addToast) addToast("Preparing PDF download...");
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {isPreview ? (
          <button className={styles.backBtn} onClick={() => setMode('edit')}>
            <ChevronLeft size={16} strokeWidth={2.5}/>
            Back to editing
          </button>
        ) : (
          <div className={styles.contractInfo}>
            <div className={styles.mobileMenu}>
              <Menu size={20} />
            </div>
            <div className={styles.brandingWrapper}>
              <div className={styles.brandIcon}><ShieldCheck size={18} /></div>
              <div>
                <h1 className={styles.title}>{contract.name}</h1>
                <div className={styles.meta}>
                  <div className={styles.metaBadge}>{contract.solicitationId}</div>
                  <span className={styles.dot}>•</span>
                  <span>{contract.agency}</span>
                  <span className={styles.dot}>•</span>
                  <span>NAICS {contract.naics}</span>
                  <span className={styles.dot}>•</span>
                  <span className={styles.deadlineHighlight}>Due: {contract.deadline}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.right}>
        {!isPreview ? (
          <>
            <div className={styles.progressWrapper}>
              <div 
                className={styles.progressCircle} 
                style={{ background: `conic-gradient(var(--color-brand-accent) ${progressPercent}%, var(--color-border-subtle) 0)` }}
              >
                <div className={styles.progressCircleInner}>
                  {progressPercent}%
                </div>
              </div>
              <div className={styles.progressTextGroup}>
                <span className={styles.progressTitle}>Document Readiness</span>
                <span className={styles.progressSubtitle}>{contract.sectionsComplete} of {contract.totalSections} sections drafted</span>
              </div>
            </div>
            
            <button className={styles.iconBtn} onClick={handleSaveDraft} title="Save Draft">
              <Save size={16} />
              <span className={styles.btnText}>Save Draft</span>
            </button>
            <button className={styles.primaryBtn} onClick={() => setMode('preview')}>
              <FileText size={16} />
              <span className={styles.btnText}>Preview Final Doc</span>
            </button>
          </>
        ) : (
          <>
            <button className={styles.iconBtn} onClick={handleDownload} title="Download as PDF">
              <Download size={16} />
              <span className={styles.btnText}>Download as PDF</span>
            </button>
            <div className={styles.submitWrapper} title={isSubmitLocked ? `Resolve ${unresolvedFlags} flag${unresolvedFlags > 1 ? 's' : ''} to enable submission` : ''}>
              <button className={styles.submitBtn} disabled={isSubmitLocked}>
                Submit Proposal
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
