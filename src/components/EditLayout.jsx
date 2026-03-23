import React, { useState } from 'react';
import Header from './Header';
import ProposalSection from './ProposalSection';
import FlagsPanel from './FlagsPanel';
import AIChatPanel from './AIChatPanel';
import styles from '../styles/Layout.module.css';

export default function EditLayout({ flags, setFlags, setMode, contract, addToast }) {
  const [activeTab, setActiveTab] = useState('technical');

  return (
    <div className={styles.layoutContainer}>
      <Header mode="edit" setMode={setMode} contract={contract} flags={flags} addToast={addToast} />
      
      <main className={styles.editMain}>
        <div className={styles.leftColumn}>
          <FlagsPanel flags={flags} setFlags={setFlags} />
          <ProposalSection activeTab={activeTab} setActiveTab={setActiveTab} addToast={addToast} />
        </div>
        
        <div className={styles.rightColumn}>
          <AIChatPanel />
        </div>
      </main>
    </div>
  );
}
