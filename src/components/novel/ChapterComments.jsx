import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { useNovel } from '../../context/NovelContext';

export default function ChapterComments({ chapterId, isNight }) {
  const { getCommentsForChapter, addChapterComment } = useNovel();
  const comments = getCommentsForChapter(chapterId);

  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) {
      setError('Nama dan komentar wajib diisi.');
      return;
    }
    addChapterComment(chapterId, { name, content });
    setName('');
    setContent('');
    setError('');
  };

  const cardClass = isNight
    ? 'border-white/10 bg-[#242022] text-[#EAE2D8]'
    : 'border-[#292323]/10 bg-white text-[#292323]';

  const inputClass = isNight
    ? 'border-white/15 bg-[#1A1718] text-[#EAE2D8] placeholder:text-white/40 focus:border-[#EAD4D5]'
    : 'border-[#292323]/15 bg-[#FAF7F2]/60 text-[#292323] placeholder:text-[#292323]/45 focus:border-[#6D1F32] focus:bg-white';

  const mutedText = isNight ? 'text-[#EAE2D8]/65' : 'text-[#292323]/65';

  return (
    <section className="mt-12 border-t border-current/10 pt-10">
      <div className="flex items-center gap-2">
        <MessageCircle
          size={19}
          className={isNight ? 'text-[#EAD4D5]' : 'text-[#6D1F32]'}
        />
        <h3 className="font-serif-editorial text-xl font-bold">
          Komentar Bab ({comments.length})
        </h3>
      </div>
      <p className={`mt-1 text-sm ${mutedText}`}>
        Diskusikan adegan favorit atau teori Anda untuk bab ini.
      </p>

      {/* Comment Form */}
      <form
        onSubmit={handleSubmit}
        className={`mt-5 rounded-2xl border p-5 ${cardClass}`}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label className={`mb-1 block text-xs font-semibold ${mutedText}`}>
              Nama
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${inputClass}`}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={`mb-1 block text-xs font-semibold ${mutedText}`}>
              Komentar
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tulis komentar atau reaksi Anda..."
                className={`w-full flex-1 rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${inputClass}`}
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#6D1F32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B263D] cursor-pointer"
              >
                <Send size={14} />
                <span>Kirim</span>
              </button>
            </div>
          </div>
        </div>
        {error && (
          <p className="mt-2 text-xs font-medium text-rose-500">{error}</p>
        )}
      </form>

      {/* Comments List */}
      <div className="mt-5 space-y-3">
        {comments.length === 0 ? (
          <div
            className={`rounded-2xl border border-dashed p-6 text-center text-sm ${
              isNight
                ? 'border-white/15 text-white/55'
                : 'border-[#292323]/15 text-[#292323]/60'
            }`}
          >
            Belum ada komentar di bab ini. Jadilah yang pertama berkomentar!
          </div>
        ) : (
          comments.map((item) => (
            <article
              key={item.id}
              className={`rounded-2xl border p-4 sm:p-5 ${cardClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{item.name}</span>
                <span className={`text-xs ${mutedText}`}>
                  {new Date(item.createdAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed opacity-90">
                {item.content}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
