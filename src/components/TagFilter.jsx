import React from 'react';

const TagFilter = ({ allTags, selectedTag, onTagSelect }) => {
  if (allTags.length === 0) return null;

  return (
    <div className="tag-filter">
      <span className="tag-filter-label">タグ：</span>
      <button
        className={`tag-chip ${selectedTag === '' ? 'active' : ''}`}
        onClick={() => onTagSelect('')}
      >
        すべて
      </button>
      {allTags.map((tag) => (
        <button
          key={tag}
          className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
          onClick={() => onTagSelect(tag)}
        >
          #{tag}
        </button>
      ))}
    </div>
  );
};

export default TagFilter;
