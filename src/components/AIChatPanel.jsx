import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, MessageSquare, X, ArrowUp } from 'lucide-react';
import styles from '../styles/AIChatPanel.module.css';

const QUICK_ACTIONS = [
  "Shorten a section",
  "Make more formal",
  "What's still missing?",
  "Strengthen opening"
];

export default function AIChatPanel() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: 'Hi! I drafted this proposal using your Past Performance Record and set-aside profile. What would you like to refine?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'ai', 
        text: "I've updated the document based on your request. Let me know if you need any other adjustments!" 
      }]);
    }, 1500);
  };

  const currentUnread = messages.filter(m => m.role === 'ai').length - 1;

  return (
    <>
      {/* Mobile Floating Button */}
      {!isOpenMobile && (
        <button 
          className={styles.fabBtn} 
          onClick={() => setIsOpenMobile(true)}
        >
          <MessageSquare size={24} color="white" />
          {currentUnread > 0 && <span className={styles.badge}>{currentUnread}</span>}
        </button>
      )}

      {/* Main Chat Container */}
      <div className={`${styles.chatContainer} ${isOpenMobile ? styles.mobileOpen : styles.mobileClosed}`}>
        
        {/* Mobile Header (Drag Handle / Close) */}
        <div className={styles.mobileHeader}>
          <div className={styles.dragHandle}></div>
          <button className={styles.closeBtn} onClick={() => setIsOpenMobile(false)}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.chatHeader}>
          <div className={styles.headerTitleGroup}>
            <Bot size={20} className={styles.botIcon} />
            <span>GovPreneurs AI</span>
            <span className={styles.onlineDot} title="Online and ready"></span>
          </div>
          <div className={styles.headerSubtitle}>Pro Engine</div>
        </div>

        <div className={styles.messagesList}>
          {messages.map(msg => (
            <div key={msg.id} className={`${styles.messageWrapper} ${msg.role === 'user' ? styles.wrapperUser : styles.wrapperAi}`}>
              <div className={`${styles.messageBubble} ${msg.role === 'user' ? styles.bubbleUser : styles.bubbleAi}`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className={`${styles.messageWrapper} ${styles.wrapperAi}`}>
              <div className={`${styles.messageBubble} ${styles.bubbleAi} ${styles.typingIndicator}`}>
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <div className={styles.inputArea}>
          <div className={styles.quickActions}>
            {QUICK_ACTIONS.map((action, i) => (
              <button 
                key={i} 
                className={styles.quickChip}
                onClick={() => handleSend(action)}
              >
                {action}
              </button>
            ))}
          </div>
          
          <form className={styles.inputForm} onSubmit={(e) => { e.preventDefault(); handleSend(input); }}>
            <input 
              type="text" 
              className={styles.inputField} 
              placeholder="Ask me to change anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              type="submit" 
              className={styles.sendBtn}
              disabled={!input.trim()}
            >
              <ArrowUp size={16} />
            </button>
          </form>
        </div>
      </div>

      {isOpenMobile && <div className={styles.backdrop} onClick={() => setIsOpenMobile(false)}></div>}
    </>
  );
}
