import React, { useState } from 'react';
import { 
  CheckCircle, 
  MoreHorizontal, 
  Briefcase, 
  FileText,
  RefreshCcw,
  Maximize,
  Minimize,
  BookOpen,
  Info
} from 'lucide-react';
import styles from '../styles/ProposalSection.module.css';

const TABS = [
  { id: 'cover', label: 'Cover Summary' },
  { id: 'technical', label: 'Technical Approach' },
  { id: 'past_perf', label: 'Past Performance' },
  { id: 'management', label: 'Management Plan' },
  { id: 'diff', label: 'Differentiators' }
];

const CONTENT_VARIATIONS = {
  initial: "SafeGuard Security proposes a comprehensive 24/7 uniformed security solution leveraging its established operational model and GSA-compliant procedures. Our deployment methodology centers on tiered access control, daily shift briefings, and real-time incident logging — reducing response time to under 4 minutes across all monitored facilities. All proposed personnel hold ITAR-compliant clearances and have completed FAR Part 46-aligned quality assurance training, directly satisfying Section C.3 of the solicitation requirements.",
  formal: "In accordance with Solicitation GSA-R7-26-001 Section C.3, SafeGuard Security LLC details a rigorous 24/7 uniformed protection framework. Leveraging a standardized, multi-tiered access control hierarchy and integrated incident logging systems, our established protocol guarantees response times not exceeding four (4) minutes. Every assigned security professional maintains active ITAR-compliant certifications and has successfully graduated from FAR Part 46-designated Quality Assurance regimens.",
  expand: "SafeGuard Security proposes an expansive 24/7 uniformed security solution explicitly designed to meet and exceed GSA-compliant procedures. Our deployment methodology centers on tiered access control, integrating electronic verification with physical presence. Furthermore, we conduct daily supervisory shift briefings and maintain a real-time, cloud-based incident logging portal. This combination of personnel excellence and technological integration reduces critical response times to under 4 minutes across all monitored facilities. Additionally, all proposed personnel hold ITAR-compliant clearances and have completed rigorous FAR Part 46-aligned quality assurance training, ensuring continuous adherence to Section C.3 of the solicitation requirements.",
  simplify: "SafeGuard Security offers a proven 24/7 uniformed security team that meets all GSA requirements. Using strict access control and real-time logging, we keep our emergency response times under 4 minutes. All of our guards hold the required ITAR clearances and have passed FAR Part 46 quality assurance training, fulfilling Section C.3 of the contract.",
  regenerate: "SafeGuard Security will deploy a highly trained, 24/7 uniformed guard force utilizing our proprietary incident management system. Our GSA-compliant strategy incorporates tiered building access and continuous personnel training to achieve emergency response times under 4 minutes. Fully satisfying Section C.3, our guards are ITAR-cleared and maintain active FAR Part 46 quality assurance certifications."
};

const INITIAL_CONTENT = {
  cover: "This proposal responds to GSA-R7-26-001 for comprehensive security services. SafeGuard Security, a Veteran-Owned Small Business, brings 15 years of federal facility protection experience and a dedicated workforce.",
  past_perf: "SafeGuard has successfully executed three comparable contracts within the past five years, each exceeding $1.5M in total value. Our performance rating averages 4.8/5 on CPARS across all federal civilian agencies, reflecting our commitment to excellence and reliability.",
  management: "Our project manager, John Doe (PMP), will oversee daily operations. He has 10 years of experience managing GSA security details. Shift supervisors will conduct daily briefings and ensure all personnel adhere to post orders.",
  diff: "As a VOSB with completely cleared personnel and a proprietary incident tracking system, SafeGuard drastically reduces response times while maintaining impeccable compliance with federal standards."
};

export default function ProposalSection({ activeTab, setActiveTab, addToast }) {
  const [showMenu, setShowMenu] = useState(false);
  const [technicalState, setTechnicalState] = useState('initial');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAction = (action) => {
    if(activeTab !== 'technical') {
      if(addToast) addToast("Try this action on the Technical Approach tab for the demo.");
      return;
    }
    setShowMenu(false);
    setIsProcessing(true);
    if(addToast) addToast("AI is drafting a new version...");

    setTimeout(() => {
      setTechnicalState(action);
      setIsProcessing(false);
      if(addToast) addToast(`Section successfully updated via AI.`);
    }, 1200);
  };

  const renderTechnicalContent = () => {
    const text = CONTENT_VARIATIONS[technicalState];
    // Split the text to insert citations manually for demo
    const parts = text.split("4 minutes");
    const clearanceParts = parts[1] ? parts[1].split(/ clearances|certifications/) : [];

    if(parts.length < 2) return <p className={styles.paragraph}>{text}</p>;

    return (
      <p className={styles.paragraph}>
        {parts[0]}4 minutes
        <span className={styles.citationWrapper}>
          <span className={styles.citationBadge}>
            <FileText size={12} strokeWidth={2.5} /> <span className={styles.cipherText}>[1] Past Perf</span>
          </span>
          <div className={styles.citationTooltip}>
            <strong>Extraction Source</strong>
            <p>From Document: <em>Past Performance Record, Project 2</em> (Page 4, Paragraph 2)</p>
            <p className={styles.quote}>"...average emergency response time was logged at 3.8 minutes across the Northern campus..."</p>
          </div>
        </span>
        {clearanceParts[0]} clearances
        <span className={styles.citationWrapper}>
          <span className={styles.citationBadge}>
            <FileText size={12} strokeWidth={2.5} /> <span className={styles.cipherText}>[2] Cert Reg</span>
          </span>
          <div className={styles.citationTooltip}>
            <strong>Extraction Source</strong>
            <p>From Document: <em>Personnel Certification Register 2025</em></p>
            <p className={styles.quote}>"All listed officers active ITAR clearance valid through 2028."</p>
          </div>
        </span>
        {clearanceParts[1]}
      </p>
    );
  };

  return (
    <div className={styles.container}>
      {/* Top Banner - Match Quality */}
      <div className={styles.matchBanner}>
        <div className={styles.matchIconWrapper}>
          <CheckCircle size={18} strokeWidth={2.5}/>
        </div>
        <div className={styles.matchText}>
          <strong>Excellent Match (87%)</strong>
          <span>The current drafted sections highly align with the solicitation requirements.</span>
        </div>
      </div>

      <div className={styles.navigationHeader}>
        <div className={styles.helperHeader}>
          <h2>Review & Edit Proposal Sections</h2>
          <p>Read through each section generated by the AI. Review sources (blue badges) or ask the AI to refine the tone using the actions menu.</p>
        </div>
        
        <div className={styles.tabsContainer}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.editorContent}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>
            {TABS.find(t => t.id === activeTab)?.label}
          </h3>
          
          <div className={styles.sectionActions}>
            <button className={styles.actionBtn} onClick={() => handleAction('formal')} disabled={isProcessing}>
              <Briefcase size={14} /> Make formal
            </button>
            <button className={styles.actionBtn} onClick={() => handleAction('expand')} disabled={isProcessing}>
              <Maximize size={14} /> Expand
            </button>
            <button className={styles.actionBtn} onClick={() => handleAction('simplify')} disabled={isProcessing}>
              <Minimize size={14} /> Simplify
            </button>
            <button className={styles.actionBtn} onClick={() => handleAction('regenerate')} disabled={isProcessing}>
              <RefreshCcw size={14} className={isProcessing ? styles.spin : ''} /> Regenerate
            </button>

            <div className={styles.mobileMenuContainer}>
              <button 
                className={styles.mobileMenuBtn} 
                onClick={() => setShowMenu(!showMenu)}
              >
                <MoreHorizontal size={18} />
              </button>
              {showMenu && (
                <div className={styles.mobileDropdown}>
                  <button onClick={() => handleAction('formal')}><Briefcase size={14}/> Make formal</button>
                  <button onClick={() => handleAction('expand')}><Maximize size={14}/> Expand</button>
                  <button onClick={() => handleAction('simplify')}><Minimize size={14}/> Simplify</button>
                  <button onClick={() => handleAction('regenerate')}><RefreshCcw size={14}/> Regenerate</button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={`${styles.documentBody} ${isProcessing ? styles.processingOpacity : ''}`}>
          {activeTab === 'technical' ? (
             renderTechnicalContent()
          ) : (
            <p className={styles.paragraph}>
              {INITIAL_CONTENT[activeTab]}
              <span className={styles.citationWrapper}>
                <span className={styles.citationBadge}>
                  <BookOpen size={12} strokeWidth={2.5}/> <span className={styles.cipherText}>[1] Overview</span>
                </span>
                <div className={styles.citationTooltip}>
                  <strong>Extraction Source</strong>
                  <p>From your profile documents regarding {activeTab.replace('_', ' ')}.</p>
                </div>
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
