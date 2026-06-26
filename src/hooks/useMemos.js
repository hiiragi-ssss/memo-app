import { useState, useCallback } from 'react';

const STORAGE_KEY = 'memo-app-data';

const loadFromStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (memos) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
};

export const useMemos = () => {
  const [memos, setMemos] = useState(loadFromStorage);

  const addMemo = useCallback((title, content, tags) => {
    const newMemo = {
      id: Date.now(),
      title,
      content,
      tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setMemos((prev) => {
      const updated = [newMemo, ...prev];
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const updateMemo = useCallback((id, title, content, tags) => {
    setMemos((prev) => {
      const updated = prev.map((memo) =>
        memo.id === id
          ? { ...memo, title, content, tags, updatedAt: new Date().toISOString() }
          : memo
      );
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const deleteMemo = useCallback((id) => {
    setMemos((prev) => {
      const updated = prev.filter((memo) => memo.id !== id);
      saveToStorage(updated);
      return updated;
    });
  }, []);

  return { memos, addMemo, updateMemo, deleteMemo };
};
