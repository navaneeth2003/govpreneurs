import React, { useState } from 'react';
import Header from './Header';
import styles from '../styles/Layout.module.css';
import previewStyles from '../styles/PreviewLayout.module.css';

export default function PreviewLayout({ flags, setFlags, setMode, contract, addToast }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      if(addToast) addToast("Proposal submitted successfully!");
      setIsSubmitting(false);
      setShowConfirm(false);
    }, 2000);
  };

  return (
    <div className={styles.layoutContainer}>
      <Header mode="preview" setMode={setMode} contract={contract} flags={flags} addToast={addToast} />
      
      <main className={styles.previewMain}>
        <div className={styles.documentWrapper}>
          
          <div className={previewStyles.documentPage}>
            {/* Professional Header */}
            <div className={previewStyles.docHeader}>
              <div className={previewStyles.companyId}>
                <strong>{contract.company}</strong><br/>
                UEI: MNX9T8CQR7A5<br/>
                CAGE: 8B9V1
              </div>
              <div className={previewStyles.docMeta}>
                <strong>PROPOSAL SUBMISSION</strong><br/>
                Date: {new Date().toLocaleDateString()}<br/>
                Solicitation: GSA-R7-26-001
              </div>
            </div>

            <div className={previewStyles.titleBlock}>
              <h1>{contract.name}</h1>
              <p>Submitted to: {contract.agency}</p>
            </div>

            {/* Sections */}
            <div className={previewStyles.sectionBlock}>
              <h2>1.0 Technical Approach</h2>
              <p>
                SafeGuard Security proposes a comprehensive 24/7 uniformed security solution leveraging its established operational model and GSA-compliant procedures. Our deployment methodology centers on tiered access control, daily shift briefings, and real-time incident logging — reducing response time to under 4 minutes<span className={previewStyles.citation}>[1]</span> across all monitored facilities.
              </p>
              <p>
                All proposed personnel hold ITAR-compliant clearances<span className={previewStyles.citation}>[2]</span> and have completed FAR Part 46-aligned quality assurance training, directly satisfying Section C.3 of the solicitation requirements.
              </p>
            </div>

            {/* Page Break Indicator */}
            <div className={previewStyles.pageBreak}>
              <hr />
              <span>Page 1 of 5</span>
              <hr />
            </div>

            <div className={previewStyles.sectionBlock}>
              <h2>2.0 Past Performance</h2>
              <p>
                SafeGuard has successfully executed three comparable contracts within the past five years, each exceeding $1.5M in total value. Our performance rating averages 4.8/5 on CPARS across all federal civilian agencies.
              </p>
            </div>

            {/* Footer on last page */}
            <div className={previewStyles.docFooter}>
              <span>{contract.company}</span>
              <span>Solicitation: GSA-R7-26-001</span>
              <span>Proprietary and Confidential</span>
            </div>
          </div>
          
        </div>
      </main>

      {/* Confirmation Modal logic would ideally go here or in App, handled simply here */}
      {showConfirm && (
        <div className={previewStyles.modalBackdrop}>
          <div className={previewStyles.modalContent}>
            <h3>Submit Proposal</h3>
            <p>Your proposal will be submitted to the General Services Administration. This cannot be undone. Review your final document before confirming.</p>
            <div className={previewStyles.modalActions}>
              <button onClick={() => setShowConfirm(false)}>Go back</button>
              <button className={previewStyles.primaryConfirm} onClick={handleSubmit}>
                {isSubmitting ? "Submitting..." : "Submit now"}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Mobile Sticky action bar */}
      <div className={previewStyles.mobileActionBar}>
        <button className={previewStyles.mobileBackBtn} onClick={() => setMode('edit')}>Back</button>
        <button 
          className={previewStyles.mobileSubmitBtn} 
          disabled={flags.some(f => !f.resolved)}
          onClick={() => setShowConfirm(true)}
        >
          Submit Proposal
        </button>
      </div>
    </div>
  );
}
