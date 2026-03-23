import React from 'react';
import { Check } from 'lucide-react';
import styles from '../styles/Toast.module.css';

export default function Toast({ message }) {
  return (
    <div className={styles.toast}>
      <div className={styles.iconRing}>
        <Check size={14} />
      </div>
      <span className={styles.text}>{message}</span>
    </div>
  );
}
