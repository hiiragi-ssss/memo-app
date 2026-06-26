import React from 'react';
import MemoItem from './MemoItem';

const MemoList = ({ memos, onEdit, onDelete }) => {
  if (memos.length === 0) {
    return (
      <div className="empty-state">
        <p>メモがありません</p>
        <p className="empty-hint">「＋ 新しいメモ」ボタンで作成してください</p>
      </div>
    );
  }

  return (
    <div className="memo-list">
      {memos.map((memo) => (
        <MemoItem key={memo.id} memo={memo} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default MemoList;
