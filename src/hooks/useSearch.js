import { useState, useMemo } from 'react';

export const useSearch = (memos) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const allTags = useMemo(() => {
    const tagSet = new Set();
    memos.forEach((memo) => memo.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [memos]);

  const filteredMemos = useMemo(() => {
    return memos.filter((memo) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        memo.title.toLowerCase().includes(query) ||
        memo.content.toLowerCase().includes(query) ||
        memo.tags.some((tag) => tag.toLowerCase().includes(query));
      const matchesTag = !selectedTag || memo.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [memos, searchQuery, selectedTag]);

  return { searchQuery, setSearchQuery, selectedTag, setSelectedTag, allTags, filteredMemos };
};
