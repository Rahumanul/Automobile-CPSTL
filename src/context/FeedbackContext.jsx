import { createContext, useContext, useEffect, useState } from 'react';
import { seedFeedback } from '../data/seedFeedback';

const FeedbackContext = createContext(null);
const STORAGE_KEY = 'cpstl_auto_feedback_v1';
const INQUIRY_KEY = 'cpstl_auto_inquiries_v1';

export function FeedbackProvider({ children }) {
  const [feedbacks, setFeedbacks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fall through to seed data
    }
    return seedFeedback;
  });

  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem(INQUIRY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
    } catch {
      // ignore storage quota errors
    }
  }, [feedbacks]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRY_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore storage quota errors
    }
  }, [inquiries]);

  const generateRefId = (type) => {
    const prefix = type === 'Internal' ? 'INT' : 'EXT';
    const year = new Date().getFullYear();
    const nums = feedbacks
      .map((f) => {
        const match = String(f.id).match(/(\d+)$/);
        return match ? parseInt(match[1], 10) : 1000;
      })
      .filter((n) => !Number.isNaN(n));
    const nextNum = (nums.length ? Math.max(...nums) : 1000) + 1;
    return `CPSTL-${prefix}-${year}-${nextNum}`;
  };

  const addFeedback = (payload) => {
    const id = generateRefId(payload.type);
    const newRecord = {
      ...payload,
      id,
      status: 'Open',
      resolutionNote: '',
      createdAt: new Date().toISOString(),
    };
    setFeedbacks((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const updateFeedbackStatus = (id, status, resolutionNote) => {
    setFeedbacks((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              resolutionNote: resolutionNote !== undefined ? resolutionNote : item.resolutionNote,
            }
          : item
      )
    );
  };

  const deleteFeedback = (id) => {
    setFeedbacks((prev) => prev.filter((item) => item.id !== id));
  };

  const resetToSampleData = () => {
    setFeedbacks(seedFeedback);
  };

  const addInquiry = (inquiry) => {
    const record = {
      ...inquiry,
      id: `INQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [record, ...prev]);
    return record;
  };

  return (
    <FeedbackContext.Provider
      value={{
        feedbacks,
        inquiries,
        addFeedback,
        updateFeedbackStatus,
        deleteFeedback,
        resetToSampleData,
        addInquiry,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    throw new Error('useFeedback must be used within FeedbackProvider');
  }
  return ctx;
}
