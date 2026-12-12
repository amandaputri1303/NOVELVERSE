import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Edit3,
  FileText,
  MessageSquare,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { countChapterWords, useNovel } from '../context/NovelContext';

const COVER_PALETTES = [
  { label: 'Burgundy', bg: '#5B1A2B', accent: '#EAD4D5', text: '#FAF7F2' },
  { label: 'Navy Malam', bg: '#1E2A3A', accent: '#D8C7A8', text: '#FAF7F2' },
  { label: 'Zamrud Tua', bg: '#1F3A32', accent: '#DCE8DF', text: '#FAF7F2' },
  { label: 'Arang Klasik', bg: '#2B2628', accent: '#EAD4D5', text: '#FAF7F2' },
];

const EMPTY_CHAPTER = {
  number: '',
  title: '',
  publishedAt: new Date().toISOString().slice(0, 10),
  authorNote: '',
  content: '',
};

export default function StudioPage() {
  const {
    novel,
    chapters,
    commentsByChapter,
    reviews,
    updateNovel,
    addChapter,
    updateChapter,
    deleteChapter,
    deleteChapterComment,
    deleteNovelReview,
    resetDemoData,
  } = useNovel();

  const [activeTab, setActiveTab] = useState('novel');
  const [novelSavedMsg, setNovelSavedMsg] = useState('');

  const [novelForm, setNovelForm] = useState({
    title: novel.title,
    subtitle: novel.subtitle || '',
    author: novel.author,
    authorRole: novel.authorRole || '',
    authorBio: novel.authorBio || '',
    genre: novel.genre,
    status: novel.status || 'Ongoing',
    year: novel.year || 2026,
    cover: novel.cover || '',
    tagsText: (novel.tags || []).join(', '),
    synopsisText: Array.isArray(novel.synopsis)
      ? novel.synopsis.join('\n\n')
      : novel.synopsis || '',
    coverPalette: novel.coverPalette || COVER_PALETTES[0],
  });

  const [chapterModalOpen, setChapterModalOpen] = useState(false);
  const [editingChapterId, setEditingChapterId] = useState(null);
  const [chapterForm, setChapterForm] = useState(EMPTY_CHAPTER);
  const [chapterError, setChapterError] = useState('');

  const allComments = useMemo(() => {
    const rows = [];
    Object.entries(commentsByChapter).forEach(([chapId, list]) => {
      const chap = chapters.find((c) => c.id === chapId);
      list.forEach((item) => {
        rows.push({
          ...item,
          chapterId: chapId,
          chapterTitle: chap?.title || 'Bab Dihapus',
        });
      });
    });
    return rows.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [commentsByChapter, chapters]);

  const handleSaveNovel = (e) => {
    e.preventDefault();
    if (!novelForm.title.trim() || !novelForm.author.trim()) return;

    updateNovel({
      title: novelForm.title.trim(),
      subtitle: novelForm.subtitle.trim(),
      author: novelForm.author.trim(),
      authorRole: novelForm.authorRole.trim(),
      authorBio: novelForm.authorBio.trim(),
      genre: novelForm.genre.trim() || 'Fiksi',
      status: novelForm.status,
      year: Number(novelForm.year) || 2026,
      cover: novelForm.cover.trim(),
      coverPalette: novelForm.coverPalette,
      tags: novelForm.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      synopsis: novelForm.synopsisText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    });

    setNovelSavedMsg('Detail novel berhasil disimpan.');
    setTimeout(() => setNovelSavedMsg(''), 3000);
  };

  const openNewChapterModal = () => {
    const nextNum =
      chapters.length > 0
        ? Math.max(...chapters.map((c) => Number(c.number) || 0)) + 1
        : 1;
    setEditingChapterId(null);
    setChapterForm({
      ...EMPTY_CHAPTER,
      number: String(nextNum),
      publishedAt: new Date().toISOString().slice(0, 10),
    });
    setChapterError('');
    setChapterModalOpen(true);
  };

  const openEditChapterModal = (chapter) => {
    setEditingChapterId(chapter.id);
    setChapterForm({
      number: String(chapter.number),
      title: chapter.title,
      publishedAt: chapter.publishedAt || new Date().toISOString().slice(0, 10),
      authorNote: chapter.authorNote || '',
      content: Array.isArray(chapter.content)
        ? chapter.content.join('\n\n')
        : '',
    });
    setChapterError('');
    setChapterModalOpen(true);
  };

  const handleChapterSubmit = (e) => {
    e.preventDefault();
    if (!chapterForm.title.trim() || !chapterForm.content.trim()) {
      setChapterError('Judul bab dan isi cerita wajib diisi.');
      return;
    }
    if (editingChapterId) {
      updateChapter(editingChapterId, chapterForm);
    } else {
      addChapter(chapterForm);
    }
    setChapterModalOpen(false);
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Kembalikan novel, bab, dan komentar ke contoh awal? Perubahan Anda di browser akan diganti.'
      )
    ) {
      resetDemoData();
      window.location.reload();
    }
  };

  return (
    <div className="page-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#292323]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6D1F32]">
            Studio Penulis
          </p>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[#292323]">
            Kelola Novel & Bab
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#292323]/70">
            Ubah judul, sinopsis, sampul, serta tulis atau perbarui bab novel
            Anda langsung dari sini. Semua perubahan tersimpan di browser Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#292323]/15 bg-white px-4 py-2 text-xs font-semibold text-[#292323]/75 hover:border-rose-300 hover:text-rose-700 cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset Contoh</span>
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#6D1F32]/25 bg-white px-4 py-2 text-xs font-semibold text-[#6D1F32] hover:bg-[#EAD4D5]/35"
          >
            <ArrowLeft size={14} />
            <span>Lihat Halaman Novel</span>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'novel', label: 'Identitas Novel', icon: BookOpen },
          {
            id: 'chapters',
            label: `Daftar Bab (${chapters.length})`,
            icon: FileText,
          },
          {
            id: 'moderation',
            label: `Komentar & Ulasan (${allComments.length + reviews.length})`,
            icon: MessageSquare,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#6D1F32] text-white'
                  : 'border border-[#292323]/12 bg-white text-[#292323]/80 hover:border-[#6D1F32]/40'
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Novel Metadata */}
      {activeTab === 'novel' && (
        <form
          onSubmit={handleSaveNovel}
          className="mt-7 rounded-2xl border border-[#292323]/10 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Judul Novel *
              </label>
              <input
                type="text"
                required
                value={novelForm.title}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, title: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Nama Penulis *
              </label>
              <input
                type="text"
                required
                value={novelForm.author}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, author: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Subjudul / Tagline
              </label>
              <input
                type="text"
                value={novelForm.subtitle}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, subtitle: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Genre
              </label>
              <input
                type="text"
                value={novelForm.genre}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, genre: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                  Status
                </label>
                <select
                  value={novelForm.status}
                  onChange={(e) =>
                    setNovelForm({ ...novelForm, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
                >
                  <option value="Ongoing">Ongoing</option>
                  <option value="Tamat">Tamat</option>
                  <option value="Hiatus">Hiatus</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                  Tahun
                </label>
                <input
                  type="number"
                  value={novelForm.year}
                  onChange={(e) =>
                    setNovelForm({ ...novelForm, year: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                URL Gambar Sampul (Opsional)
              </label>
              <input
                type="url"
                value={novelForm.cover}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, cover: e.target.value })
                }
                placeholder="Kosongkan untuk pakai sampul hardcover otomatis"
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Warna Sampul Bawaan
              </label>
              <div className="flex flex-wrap gap-2">
                {COVER_PALETTES.map((pal) => {
                  const selected = novelForm.coverPalette?.bg === pal.bg;
                  return (
                    <button
                      key={pal.label}
                      type="button"
                      onClick={() =>
                        setNovelForm({ ...novelForm, coverPalette: pal })
                      }
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        selected
                          ? 'border-[#6D1F32] bg-[#EAD4D5]/45 text-[#6D1F32]'
                          : 'border-[#292323]/15 text-[#292323]/75'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: pal.bg }}
                      />
                      {pal.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Tag Tema (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={novelForm.tagsText}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, tagsText: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Sinopsis Novel (pisahkan paragraf dengan baris kosong)
              </label>
              <textarea
                rows={6}
                value={novelForm.synopsisText}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, synopsisText: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm leading-relaxed focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                Bio Singkat Penulis
              </label>
              <textarea
                rows={2}
                value={novelForm.authorBio}
                onChange={(e) =>
                  setNovelForm({ ...novelForm, authorBio: e.target.value })
                }
                className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-emerald-700">
              {novelSavedMsg}
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#6D1F32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8B263D] cursor-pointer"
            >
              <Save size={15} />
              <span>Simpan Perubahan Novel</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Chapters */}
      {activeTab === 'chapters' && (
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#292323]/70">
              Total {chapters.length} bab terpublikasi.
            </p>
            <button
              type="button"
              onClick={openNewChapterModal}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6D1F32] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#8B263D] cursor-pointer"
            >
              <Plus size={15} />
              <span>Tulis Bab Baru</span>
            </button>
          </div>

          <div className="mt-5 divide-y divide-[#292323]/10 overflow-hidden rounded-2xl border border-[#292323]/10 bg-white">
            {chapters.map((chapter) => (
              <div
                key={chapter.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#EAD4D5]/60 px-2 py-0.5 text-[11px] font-bold text-[#6D1F32]">
                      {chapter.number === 0 ? 'Prolog' : `Bab ${chapter.number}`}
                    </span>
                    <h3 className="font-serif-editorial text-base font-semibold text-[#292323]">
                      {chapter.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[#292323]/60">
                    {chapter.publishedAt} ·{' '}
                    {countChapterWords(chapter).toLocaleString('id-ID')} kata
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/baca/${chapter.slug}`}
                    className="rounded-full border border-[#292323]/15 px-3.5 py-1.5 text-xs font-semibold text-[#292323]/80 hover:border-[#6D1F32] hover:text-[#6D1F32]"
                  >
                    Buka
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEditChapterModal(chapter)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#6D1F32]/25 px-3.5 py-1.5 text-xs font-semibold text-[#6D1F32] hover:bg-[#EAD4D5]/35 cursor-pointer"
                  >
                    <Edit3 size={12} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(`Hapus bab "${chapter.title}"?`)
                      ) {
                        deleteChapter(chapter.id);
                      }
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#292323]/15 text-[#292323]/60 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Comments & Reviews */}
      {activeTab === 'moderation' && (
        <div className="mt-7 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-serif-editorial text-lg font-bold text-[#292323]">
              Komentar per Bab ({allComments.length})
            </h2>
            <div className="mt-4 space-y-3">
              {allComments.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-[#292323]/15 bg-white p-6 text-sm text-[#292323]/60">
                  Belum ada komentar bab.
                </p>
              ) : (
                allComments.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#292323]/10 bg-white p-4"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#6D1F32]">
                        {item.chapterTitle}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#292323]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#292323]/75">
                        {item.content}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        deleteChapterComment(item.chapterId, item.id)
                      }
                      aria-label="Hapus komentar"
                      className="rounded-lg p-1.5 text-[#292323]/50 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="font-serif-editorial text-lg font-bold text-[#292323]">
              Ulasan Novel ({reviews.length})
            </h2>
            <div className="mt-4 space-y-3">
              {reviews.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-[#292323]/15 bg-white p-6 text-sm text-[#292323]/60">
                  Belum ada ulasan novel.
                </p>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#292323]/10 bg-white p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#292323]">
                        {rev.name} · {rev.rating}★
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#292323]/75">
                        {rev.comment}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteNovelReview(rev.id)}
                      aria-label="Hapus ulasan"
                      className="rounded-lg p-1.5 text-[#292323]/50 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Chapter Editor Modal */}
      {chapterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#292323]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#292323]/10 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#292323]/10 pb-4">
              <h2 className="font-serif-editorial text-xl font-bold text-[#292323]">
                {editingChapterId ? 'Edit Bab' : 'Tulis Bab Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setChapterModalOpen(false)}
                className="rounded-full p-1.5 text-[#292323]/60 hover:bg-[#FAF7F2] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleChapterSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#292323]/75">
                    Urutan Bab (0 = Prolog)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={chapterForm.number}
                    onChange={(e) =>
                      setChapterForm({ ...chapterForm, number: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#292323]/15 px-3 py-2 text-sm focus:border-[#6D1F32] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#292323]/75">
                    Tanggal Publikasi
                  </label>
                  <input
                    type="date"
                    value={chapterForm.publishedAt}
                    onChange={(e) =>
                      setChapterForm({
                        ...chapterForm,
                        publishedAt: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#292323]/15 px-3 py-2 text-sm focus:border-[#6D1F32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#292323]/75">
                  Judul Bab *
                </label>
                <input
                  type="text"
                  value={chapterForm.title}
                  onChange={(e) =>
                    setChapterForm({ ...chapterForm, title: e.target.value })
                  }
                  placeholder="Contoh: Bab 5: Surat dari Pelabuhan Lama"
                  className="w-full rounded-xl border border-[#292323]/15 px-3.5 py-2.5 text-sm focus:border-[#6D1F32] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#292323]/75">
                  Isi Cerita * (pisahkan tiap paragraf dengan baris baru)
                </label>
                <textarea
                  rows={10}
                  value={chapterForm.content}
                  onChange={(e) =>
                    setChapterForm({ ...chapterForm, content: e.target.value })
                  }
                  placeholder="Tulis isi bab novel Anda di sini..."
                  className="w-full rounded-xl border border-[#292323]/15 px-3.5 py-2.5 text-sm leading-relaxed focus:border-[#6D1F32] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#292323]/75">
                  Catatan Penulis di Akhir Bab (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={chapterForm.authorNote}
                  onChange={(e) =>
                    setChapterForm({
                      ...chapterForm,
                      authorNote: e.target.value,
                    })
                  }
                  placeholder="Pesan singkat untuk pembaca..."
                  className="w-full rounded-xl border border-[#292323]/15 px-3.5 py-2 text-sm focus:border-[#6D1F32] focus:outline-none"
                />
              </div>

              {chapterError && (
                <p className="text-xs font-medium text-rose-600">
                  {chapterError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setChapterModalOpen(false)}
                  className="rounded-full border border-[#292323]/15 px-5 py-2 text-xs font-semibold text-[#292323]/75 hover:bg-[#FAF7F2] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#6D1F32] px-6 py-2 text-xs font-semibold text-white hover:bg-[#8B263D] cursor-pointer"
                >
                  {editingChapterId ? 'Simpan Bab' : 'Terbitkan Bab'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
