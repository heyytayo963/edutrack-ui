import React from 'react';
import Link from 'next/link';
import { 
  Home, Search, Calendar, ShoppingBag, Users, 
  BookOpen, ShoppingCart, DollarSign, Settings, 
  Bell, ChevronRight 
} from 'lucide-react';

export default function Dashboard() {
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
              <li>
                <Link href="/" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium">
                  <Home className="w-5 h-5" /> Dashboard
                </Link>
              </li>
              <li>
                <Link href="/cari-tutor" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Search className="w-5 h-5" /> Cari Tutor
                </Link>
              </li>
              <li>
                <Link href="/jadwal" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5" /> Jadwal Saya
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <ShoppingBag className="w-5 h-5" /> Pesanan Saya
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Users className="w-5 h-5" /> Grup Belajar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Marketplace</p>
            <ul className="space-y-1">
              <li>
                <Link href="/materi" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <BookOpen className="w-5 h-5" /> Materi
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <ShoppingCart className="w-5 h-5" /> Pembelian Saya
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <DollarSign className="w-5 h-5" /> Jual Materi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Akun</p>
            <ul className="space-y-1">
              <li>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Settings className="w-5 h-5" /> Pengaturan
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Selamat datang kembali, <span className="font-semibold text-gray-900">Rani Aulia</span> 👋</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
              <Bell className="w-6 h-6" />
            </button>
            <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white shadow-sm overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rani" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Hero Banner */}
        <div className="bg-indigo-100 rounded-2xl p-8 mb-8 flex items-center justify-between relative overflow-hidden">
          <div className="z-10 max-w-md">
            <h2 className="text-2xl font-bold text-indigo-900 mb-2">Belajar lebih efektif bersama tutor terbaik</h2>
            <p className="text-indigo-700 mb-6">Temukan tutor sesuai kebutuhanmu dan raih prestasi akademik yang lebih tinggi!</p>
            
            <div className="flex bg-white rounded-lg p-1 shadow-sm max-w-sm">
              <input 
                type="text" 
                placeholder="Cari mata pelajaran atau tutor..." 
                className="flex-1 px-4 outline-none text-sm"
              />
              <Link href="/cari-tutor" className="bg-indigo-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition flex items-center justify-center">
                Cari Tutor
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-2 text-gray-600 mb-4 text-sm font-medium">
              <Calendar className="w-4 h-4 text-indigo-500" /> Jadwal Mendatang
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-gray-900">2</span>
              <span className="text-gray-500 text-sm">Sesi</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-2 text-gray-600 mb-4 text-sm font-medium">
              <ShoppingBag className="w-4 h-4 text-green-500" /> Pesanan Aktif
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-gray-900">1</span>
              <span className="text-gray-500 text-sm">Sesi</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-2 text-gray-600 mb-4 text-sm font-medium">
              <BookOpen className="w-4 h-4 text-orange-400" /> Materi Favorit
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-gray-900">5</span>
              <span className="text-gray-500 text-sm">Materi</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-2 text-gray-600 mb-4 text-sm font-medium">
              <DollarSign className="w-4 h-4 text-blue-500" /> Saldo EduPay
            </div>
            <div className="mb-4">
              <span className="text-2xl font-bold text-gray-900">Rp 125.000</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}