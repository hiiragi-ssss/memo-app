import React, { useState } from 'react';
import { useMemos } from './hooks/useMemos';
import { useSearch } from './hooks/useSearch';
import MemoList from './components/MemoList';
import MemoForm from './components/MemoForm';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';
import './App.css';

const App = () => {
  const { memos, addMemo, updateMemo, deleteMemo } = useMemos();
  const { searchQuery, setSearchQuery, selectedTag, setSelectedTag, allTags, filteredMemos } =
    useSearch(memos);

  const [showForm, setShowForm] = useState(false);
  const [editingMemo, setEditingMemo] = useState(null);

  const handleSave = (title, content, tags) => {
    if (editingMemo) {
      updateMemo(editingMemo.id, title, content, tags);
    } else {
      addMemo(title, content, tags);
    }
    setShowForm(false);
    setEditingMemo(null);
  };

  const handleEdit = (memo) => {
    setEditingMemo(memo);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('このメモを削除しますか？')) {
      deleteMemo(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMemo(null);
  };

  const handleNewMemo = () => {
    setEditingMemo(null);
    setShowForm(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📝 メモアプリ</h1>
        <button className="btn btn-primary new-memo-btn" onClick={handleNewMemo}>
          ＋ 新しいメモ
        </button>
      </header>

      <main className="app-main">
        <div className="controls">
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <TagFilter allTags={allTags} selectedTag={selectedTag} onTagSelect={setSelectedTag} />
        </div>

        {(searchQuery || selectedTag) && (
          <p className="result-count">{filteredMemos.length} 件のメモ</p>
        )}

        <MemoList memos={filteredMemos} onEdit={handleEdit} onDelete={handleDelete} />
      </main>

      {showForm && (
        <MemoForm onSave={handleSave} onCancel={handleCancel} editingMemo={editingMemo} />
      )}
    </div>
  );
};

export default App;
