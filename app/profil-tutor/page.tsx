import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Star, MapPin, CheckCircle } from 'lucide-react';

export default function ProfilTutor() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans flex justify-center items-start">
      <div className="bg-white max-w-xl w-full rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6 md:p-8">
        
        {/* Tombol Kembali */}
        <Link href="/cari-tutor" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 text-sm font-medium mb-6">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Cari Tutor
        </Link>

        {/* Profil Header */}
        <div className="flex items-center gap-5 border-b border-gray-100 pb-6 mb-6">
          <div className="w-20 h-20 bg-indigo-100 rounded-full overflow-hidden shrink-0 border-2 border-indigo-50">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Bima" alt="Bima Putra" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-1.5">
              Bima Putra <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-50" />
            </h1>
            <p className="text-indigo-600 text-sm font-medium mb-1">Tutor Matematika</p>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1 font-bold text-gray-900">
                <Star className="w-4 h-4 fill-orange-400 text-orange-400" /> 4.9 <span className="font-normal text-gray-400">(120 review)</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Jakarta, Indonesia
              </span>
            </div>
          </div>
        </div>

        {/* Tentang Saya */}
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Tentang Saya</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Mahasiswa S1 Matematika UI. Berpengalaman mengajar lebih dari 3 tahun untuk siswa SMP - SMA. Fokus pada pemahaman konsep dasar dan latihan soal intensif persiapan UTS/UAS.
          </p>
        </div>

        {/* Mata Pelajaran */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Mata Pelajaran</h2>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-md text-xs font-semibold">
              Matematika
            </span>
          </div>
        </div>

        {/* Harga & Action Button */}
        <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between border border-gray-100">
          <div>
            <span className="text-xs text-gray-400 block">Harga Sesi</span>
            <span className="text-xl font-bold text-gray-900">Rp80.000 <span className="text-xs font-normal text-gray-500">/ jam</span></span>
          </div>
          <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition shadow-sm">
            Pesan Sesi Sekarang
          </button>
        </div>

      </div>
    </div>
  );
}