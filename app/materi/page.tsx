import React from 'react';
import Link from 'next/link';
import { 
  Home, Search, Calendar, ShoppingBag, Users, 
  BookOpen, ShoppingCart, DollarSign, Settings, 
  Star 
} from 'lucide-react';

export default function MarketplaceMateri() {
  const materiList = [
    { id: 1, title: 'Rangkuman Kalkulus Integral', subject: 'Matematika', author: 'Bima Putra', rating: 4.9, price: 'Rp25.000', color: 'bg-blue-100 text-blue-600' },
    { id: 2, title: 'Ringkasan Fisika Listrik & Magnet', subject: 'Fisika', author: 'Salsa Nabila', rating: 4.8, price: 'Rp20.000', color: 'bg-purple-100 text-purple-600' },
    { id: 3, title: 'Catatan Kimia Organik', subject: 'Kimia', author: 'Rafi Maulana', rating: 4.7, price: 'Rp25.000', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-gray-100 p-6 hidden md:block">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center">
            <BookOpen className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-gray-900">EduTrack</span>
        </div>

        <nav className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Main Menu</p>
            <ul className="space-y-1">
              <li><Link href="/" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><Home className="w-5 h-5" /> Dashboard</Link></li>
              <li><Link href="/cari-tutor" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><Search className="w-5 h-5" /> Cari Tutor</Link></li>
              <li><Link href="/jadwal" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><Calendar className="w-5 h-5" /> Jadwal Saya</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><ShoppingBag className="w-5 h-5" /> Pesanan Saya</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><Users className="w-5 h-5" /> Grup Belajar</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Marketplace</p>
            <ul className="space-y-1">
              <li><Link href="/materi" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium"><BookOpen className="w-5 h-5" /> Materi</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><ShoppingCart className="w-5 h-5" /> Pembelian Saya</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><DollarSign className="w-5 h-5" /> Jual Materi</Link></li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Marketplace Materi</h1>
          <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white shadow-sm overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rani" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </header>

        {/* Search & Kategori */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center bg-gray-50 rounded-lg px-4 py-2 mb-4">
            <Search className="w-5 h-5 text-gray-400 mr-2" />
            <input type="text" placeholder="Cari materi atau mata pelajaran..." className="bg-transparent flex-1 outline-none text-sm" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['Semua', 'Matematika', 'Fisika', 'Kimia', 'Biologi', 'Ekonomi', 'Bahasa'].map((cat, i) => (
              <button key={i} className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${i === 0 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* List Materi */}
        <div className="space-y-4 max-w-3xl">
          {materiList.map((materi) => (
            <div key={materi.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-20 rounded-lg flex items-center justify-center font-bold text-xs p-2 text-center shadow-inner ${materi.color}`}>
                  PDF
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{materi.title}</h3>
                  <p className="text-xs text-gray-400 mb-2">{materi.subject}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>Oleh {materi.author}</span>
                    <div className="flex items-center gap-1 text-orange-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-orange-400" /> {materi.rating}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900 mb-2">{materi.price}</div>
                <button className="px-4 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-xs font-bold transition">
                  Beli Materi
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}