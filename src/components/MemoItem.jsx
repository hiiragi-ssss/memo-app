import React from 'react';

const formatDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleString('ja-JP', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  });
};

const MemoItem = ({ memo, onEdit, onDelete }) => {
  return (
    <div className="memo-card">
      <div className="memo-header">
        <h3 className="memo-title">{memo.title}</h3>
        <div className="memo-actions">
          <button className="icon-btn edit-btn" onClick={() => onEdit(memo)} title="編集">
            ✏️
          </button>
          <button className="icon-btn delete-btn" onClick={() => onDelete(memo.id)} title="削除">
            🗑️
          </button>
        </div>
      </div>
      {memo.content && <p className="memo-content">{memo.content}</p>}
      {memo.tags.length > 0 && (
        <div className="memo-tags">
          {memo.tags.map((tag) => (
            <span key={tag} className="tag-chip">#{tag}</span>
          ))}
        </div>
      )}
      <p className="memo-date">更新：{formatDate(memo.updatedAt)}</p>
    </div>
  );
};

export default MemoItem;
