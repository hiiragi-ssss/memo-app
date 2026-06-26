import React, { useState, useEffect } from 'react';

const MemoForm = ({ onSave, onCancel, editingMemo }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);

  useEffect(() => {
    if (editingMemo) {
      setTitle(editingMemo.title);
      setContent(editingMemo.content);
      setTags(editingMemo.tags);
    } else {
      setTitle('');
      setContent('');
      setTags([]);
    }
    setTagInput('');
  }, [editingMemo]);

  const handleTagKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().replace(/^#/, '');
      if (newTag && !tags.includes(newTag)) {
        setTags((prev) => [...prev, newTag]);
      }
      setTagInput('');
    }
    if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const finalTags = [...tags];
    if (tagInput.trim()) {
      const extra = tagInput.trim().replace(/^#/, '');
      if (extra && !finalTags.includes(extra)) finalTags.push(extra);
    }
    onSave(title.trim(), content.trim(), finalTags);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{editingMemo ? 'メモを編集' : '新しいメモ'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="form-input"
            type="text"
            placeholder="タイトル"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="form-textarea"
            placeholder="内容を入力..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
          />
          <div className="tag-input-wrap">
            {tags.map((tag) => (
              <span key={tag} className="tag-chip removable">
                #{tag}
                <button type="button" className="tag-remove" onClick={() => removeTag(tag)}>
                  ✕
                </button>
              </span>
            ))}
            <input
              className="tag-text-input"
              type="text"
              placeholder="タグを入力（Enterで追加）"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-cancel" onClick={onCancel}>
              キャンセル
            </button>
            <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
              {editingMemo ? '更新' : '保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MemoForm;
