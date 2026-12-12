import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CHAPTERS,
  INITIAL_CHAPTER_COMMENTS,
  INITIAL_NOVEL,
  INITIAL_NOVEL_REVIEWS,
} from '../data/novelStoryData';

const STORAGE_KEYS = {
  NOVEL: 'novelverse_single_novel_v1',
  CHAPTERS: 'novelverse_single_chapters_v1',
  COMMENTS: 'novelverse_single_comments_v1',
  REVIEWS: 'novelverse_single_reviews_v1',
  BOOKMARKS: 'novelverse_single_bookmarks_v1',
  LIKES: 'novelverse_single_likes_v1',
  PROGRESS: 'novelverse_single_progress_v1',
  PREFS: 'novelverse_single_prefs_v1',
};

const DEFAULT_PREFS = {
  fontSize: 'md', // 'sm' | 'md' | 'lg' | 'xl'
  theme: 'cream', // 'cream' | 'paper' | 'night'
  fontFamily: 'serif', // 'serif' | 'sans'
};

const DEFAULT_PROGRESS = {
  lastReadChapterId: null,
  readChapterIds: [],
};

const NovelContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function slugifyChapter(text) {
  return (
    String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'bab'
  );
}

export function countChapterWords(chapter) {
  const paragraphs = Array.isArray(chapter?.content) ? chapter.content : [];
  return paragraphs
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function getReadingMinutes(chapter) {
  const words = countChapterWords(chapter);
  return Math.max(1, Math.ceil(words / 200));
}

export function NovelProvider({ children }) {
  const [novel, setNovel] = useState(() =>
    readStorage(STORAGE_KEYS.NOVEL, INITIAL_NOVEL)
  );
  const [chapters, setChapters] = useState(() =>
    readStorage(STORAGE_KEYS.CHAPTERS, INITIAL_CHAPTERS)
  );
  const [commentsByChapter, setCommentsByChapter] = useState(() =>
    readStorage(STORAGE_KEYS.COMMENTS, INITIAL_CHAPTER_COMMENTS)
  );
  const [reviews, setReviews] = useState(() =>
    readStorage(STORAGE_KEYS.REVIEWS, INITIAL_NOVEL_REVIEWS)
  );
  const [bookmarks, setBookmarks] = useState(() =>
    readStorage(STORAGE_KEYS.BOOKMARKS, ['chap-0'])
  );
  const [likedChapterIds, setLikedChapterIds] = useState(() =>
    readStorage(STORAGE_KEYS.LIKES, [])
  );
  const [progress, setProgress] = useState(() =>
    readStorage(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS)
  );
  const [readerPrefs, setReaderPrefs] = useState(() =>
    readStorage(STORAGE_KEYS.PREFS, DEFAULT_PREFS)
  );

  useEffect(() => writeStorage(STORAGE_KEYS.NOVEL, novel), [novel]);
  useEffect(() => writeStorage(STORAGE_KEYS.CHAPTERS, chapters), [chapters]);
  useEffect(
    () => writeStorage(STORAGE_KEYS.COMMENTS, commentsByChapter),
    [commentsByChapter]
  );
  useEffect(() => writeStorage(STORAGE_KEYS.REVIEWS, reviews), [reviews]);
  useEffect(() => writeStorage(STORAGE_KEYS.BOOKMARKS, bookmarks), [bookmarks]);
  useEffect(() => writeStorage(STORAGE_KEYS.LIKES, likedChapterIds), [likedChapterIds]);
  useEffect(() => writeStorage(STORAGE_KEYS.PROGRESS, progress), [progress]);
  useEffect(() => writeStorage(STORAGE_KEYS.PREFS, readerPrefs), [readerPrefs]);

  const sortedChapters = useMemo(
    () => [...chapters].sort((a, b) => Number(a.number) - Number(b.number)),
    [chapters]
  );

  const totalWords = useMemo(
    () => chapters.reduce((sum, ch) => sum + countChapterWords(ch), 0),
    [chapters]
  );

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return Number(novel.rating) || 4.8;
    const sum = reviews.reduce((acc, item) => acc + Number(item.rating), 0);
    const blended = (Number(novel.rating || 4.8) * 3 + sum) / (3 + reviews.length);
    return Number(blended.toFixed(1));
  }, [novel.rating, reviews]);

  const updateNovel = (updates) => {
    setNovel((prev) => ({
      ...prev,
      ...updates,
      tags: Array.isArray(updates.tags) ? updates.tags : prev.tags,
      synopsis: Array.isArray(updates.synopsis)
        ? updates.synopsis
        : prev.synopsis,
    }));
  };

  const addChapter = (data) => {
    const nextNumber =
      chapters.length > 0
        ? Math.max(...chapters.map((c) => Number(c.number) || 0)) + 1
        : 1;
    const num =
      data.number !== undefined && data.number !== ''
        ? Number(data.number)
        : nextNumber;
    const id = `chap-${Date.now().toString(36)}`;
    const baseSlug = slugifyChapter(data.title);
    const slug = chapters.some((c) => c.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString(36).slice(-3)}`
      : baseSlug;

    const paragraphs = Array.isArray(data.content)
      ? data.content
      : String(data.content || '')
          .split(/\n\s*\n|\n/)
          .map((p) => p.trim())
          .filter(Boolean);

    const created = {
      id,
      number: num,
      slug,
      title: data.title.trim(),
      publishedAt:
        data.publishedAt || new Date().toISOString().slice(0, 10),
      baseLikes: Number(data.baseLikes) || 0,
      authorNote: data.authorNote?.trim() || '',
      content: paragraphs,
    };

    setChapters((prev) => [...prev, created]);
    return created;
  };

  const updateChapter = (chapterId, updates) => {
    setChapters((prev) =>
      prev.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const paragraphs = Array.isArray(updates.content)
          ? updates.content
          : updates.content !== undefined
          ? String(updates.content)
              .split(/\n\s*\n|\n/)
              .map((p) => p.trim())
              .filter(Boolean)
          : ch.content;

        return {
          ...ch,
          ...updates,
          number:
            updates.number !== undefined ? Number(updates.number) : ch.number,
          title: updates.title !== undefined ? updates.title.trim() : ch.title,
          authorNote:
            updates.authorNote !== undefined
              ? updates.authorNote.trim()
              : ch.authorNote,
          content: paragraphs,
        };
      })
    );
  };

  const deleteChapter = (chapterId) => {
    setChapters((prev) => prev.filter((ch) => ch.id !== chapterId));
    setBookmarks((prev) => prev.filter((id) => id !== chapterId));
    setLikedChapterIds((prev) => prev.filter((id) => id !== chapterId));
    setCommentsByChapter((prev) => {
      const next = { ...prev };
      delete next[chapterId];
      return next;
    });
  };

  const getCommentsForChapter = (chapterId) =>
    commentsByChapter[chapterId] || [];

  const addChapterComment = (chapterId, { name, content }) => {
    const item = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };
    setCommentsByChapter((prev) => ({
      ...prev,
      [chapterId]: [item, ...(prev[chapterId] || [])],
    }));
    return item;
  };

  const deleteChapterComment = (chapterId, commentId) => {
    setCommentsByChapter((prev) => ({
      ...prev,
      [chapterId]: (prev[chapterId] || []).filter((c) => c.id !== commentId),
    }));
  };

  const addNovelReview = ({ name, rating, comment }) => {
    const item = {
      id: `nrev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      rating: Number(rating),
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [item, ...prev]);
    return item;
  };

  const deleteNovelReview = (reviewId) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  const toggleBookmark = (chapterId) => {
    setBookmarks((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const isBookmarked = (chapterId) => bookmarks.includes(chapterId);

  const toggleChapterLike = (chapterId) => {
    setLikedChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const isChapterLiked = (chapterId) => likedChapterIds.includes(chapterId);

  const getChapterLikeCount = (chapter) =>
    (Number(chapter?.baseLikes) || 0) + (isChapterLiked(chapter?.id) ? 1 : 0);

  const markChapterRead = (chapterId) => {
    setProgress((prev) => ({
      lastReadChapterId: chapterId,
      readChapterIds: prev.readChapterIds.includes(chapterId)
        ? prev.readChapterIds
        : [...prev.readChapterIds, chapterId],
    }));
  };

  const updateReaderPrefs = (updates) => {
    setReaderPrefs((prev) => ({ ...prev, ...updates }));
  };

  const resetDemoData = () => {
    setNovel(INITIAL_NOVEL);
    setChapters(INITIAL_CHAPTERS);
    setCommentsByChapter(INITIAL_CHAPTER_COMMENTS);
    setReviews(INITIAL_NOVEL_REVIEWS);
    setBookmarks(['chap-0']);
    setLikedChapterIds([]);
    setProgress(DEFAULT_PROGRESS);
    setReaderPrefs(DEFAULT_PREFS);
  };

  const value = {
    novel,
    chapters: sortedChapters,
    commentsByChapter,
    reviews,
    bookmarks,
    likedChapterIds,
    progress,
    readerPrefs,
    totalWords,
    averageRating,
    updateNovel,
    addChapter,
    updateChapter,
    deleteChapter,
    getCommentsForChapter,
    addChapterComment,
    deleteChapterComment,
    addNovelReview,
    deleteNovelReview,
    toggleBookmark,
    isBookmarked,
    toggleChapterLike,
    isChapterLiked,
    getChapterLikeCount,
    markChapterRead,
    updateReaderPrefs,
    resetDemoData,
  };

  return (
    <NovelContext.Provider value={value}>{children}</NovelContext.Provider>
  );
}

export function useNovel() {
  const ctx = useContext(NovelContext);
  if (!ctx) {
    throw new Error('useNovel must be used inside NovelProvider');
  }
  return ctx;
}
