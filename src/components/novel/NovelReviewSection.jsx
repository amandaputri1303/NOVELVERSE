import { useState } from 'react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useNovel } from '../../context/NovelContext';
import StarRating from '../common/StarRating';

export default function NovelReviewSection() {
  const { reviews, averageRating, addNovelReview } = useNovel();

  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setFeedback('Mohon isi nama dan ulasan Anda.');
      return;
    }
    addNovelReview({ name, rating, comment });
    setName('');
    setRating(5);
    setComment('');
    setFeedback('Terima kasih! Ulasan Anda telah ditambahkan.');
    setTimeout(() => setFeedback(''), 3000);
  };

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6D1F32]">
              Apresiasi Pembaca
            </p>
            <h2 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#292323] sm:text-3xl">
              Ulasan & Kesan Pembaca
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-2xl border border-[#292323]/10 bg-white px-4 py-2.5">
            <Star size={18} className="fill-[#C88A2E] text-[#C88A2E]" />
            <div className="text-sm">
              <span className="font-bold text-[#292323]">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-[#292323]/60">
                {' '}
                / 5.0 · {reviews.length} ulasan
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#292323]/10 bg-white p-6 shadow-xs lg:col-span-5"
          >
            <h3 className="font-serif-editorial flex items-center gap-2 text-lg font-semibold text-[#292323]">
              <MessageSquarePlus size={18} className="text-[#6D1F32]" />
              Tulis Ulasan Novel
            </h3>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                  Nama Pembaca
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Rina Wijaya"
                  className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#292323] focus:border-[#6D1F32] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                  Rating
                </label>
                <StarRating
                  rating={rating}
                  size={20}
                  interactive
                  showValue={false}
                  onChange={setRating}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#292323]/75">
                  Kesan Anda terhadap Cerita
                </label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Bagikan pendapat Anda tentang alur, karakter, atau suasana novel ini..."
                  className="w-full rounded-xl border border-[#292323]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#292323] focus:border-[#6D1F32] focus:bg-white focus:outline-none"
                />
              </div>

              {feedback && (
                <p className="text-xs font-medium text-[#6D1F32]">{feedback}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#6D1F32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B263D] cursor-pointer"
              >
                Kirim Ulasan
              </button>
            </div>
          </form>

          {/* Review List */}
          <div className="space-y-4 lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#292323]/20 bg-white p-8 text-center text-sm text-[#292323]/65">
                Belum ada ulasan pembaca. Jadilah yang pertama memberi kesan!
              </div>
            ) : (
              reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-2xl border border-[#292323]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[#292323]">
                        {rev.name}
                      </h4>
                      <p className="text-xs text-[#292323]/50">
                        {new Date(rev.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <StarRating rating={rev.rating} size={14} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#292323]/80">
                    {rev.comment}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
