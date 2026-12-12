import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page-enter mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAD4D5]/70 text-[#6D1F32]">
        <Compass size={30} />
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#6D1F32]">
        Halaman 404
      </p>
      <h1 className="font-serif-editorial mt-2 text-3xl font-bold text-[#292323]">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-[#292323]/70">
        Tautan yang Anda tuju tidak tersedia. Mari kembali ke halaman utama
        novel atau langsung lanjutkan membaca.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          to="/"
          className="rounded-full bg-[#6D1F32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8B263D]"
        >
          Halaman Novel
        </Link>
        <Link
          to="/baca"
          className="rounded-full border border-[#6D1F32]/30 bg-white px-6 py-2.5 text-sm font-semibold text-[#6D1F32] hover:bg-[#EAD4D5]/40"
        >
          Mulai Membaca
        </Link>
      </div>
    </div>
  );
}
