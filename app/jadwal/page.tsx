import React from 'react';
import Link from 'next/link';
import { 
  Home, Search, Calendar, ShoppingBag, Users, 
  BookOpen, ShoppingCart, DollarSign, Settings, 
  Bell, Clock, ChevronRight 
} from 'lucide-react';

export default function JadwalSaya() {
  const jadwalList = [
    { id: 1, date: '20', month: 'Mei', title: 'Matematika - Persiapan UTS', tutor: 'Bima Putra', time: '19.00 - 20.30 WIB', status: 'Dijadwalkan', color: 'bg-green-100 text-green-700' },
    { id: 2, date: '22', month: 'Mei', title: 'Fisika - Dinamika Gerak', tutor: 'Salsa Nabila', time: '16.00 - 17.30 WIB', status: 'Dijadwalkan', color: 'bg-green-100 text-green-700' },
    { id: 3, date: '25', month: 'Mei', title: 'Kimia - Termokimia', tutor: 'Rafi Maulana', time: '19.30 - 21.00 WIB', status: 'Menunggu', color: 'bg-yellow-100 text-yellow-700' },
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
              <li><Link href="/jadwal" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium"><Calendar className="w-5 h-5" /> Jadwal Saya</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><ShoppingBag className="w-5 h-5" /> Pesanan Saya</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><Users className="w-5 h-5" /> Grup Belajar</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Marketplace</p>
            <ul className="space-y-1">
              <li><Link href="/materi" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><BookOpen className="w-5 h-5" /> Materi</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><ShoppingCart className="w-5 h-5" /> Pembelian Saya</Link></li>
              <li><Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"><DollarSign className="w-5 h-5" /> Jual Materi</Link></li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Jadwal Saya</h1>
          <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white shadow-sm overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rani" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </header>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 mb-6">
          <button className="pb-3 border-b-2 border-indigo-600 text-indigo-600 font-medium text-sm">Mendatang</button>
          <button className="pb-3 text-gray-400 font-medium text-sm hover:text-gray-600">Selesai</button>
          <button className="pb-3 text-gray-400 font-medium text-sm hover:text-gray-600">Dibatalkan</button>
        </div>

        {/* List Jadwal */}
        <div className="space-y-4 max-w-3xl">
          {jadwalList.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="bg-indigo-50 text-indigo-700 w-14 h-14 rounded-lg flex flex-col items-center justify-center font-bold">
                  <span className="text-lg leading-none">{item.date}</span>
                  <span className="text-xs uppercase mt-0.5">{item.month}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">Bersama {item.tutor}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" /> {item.time}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.color}`}>
                  {item.status}
                </span>
                <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50">
                  Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}