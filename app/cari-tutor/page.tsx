import React from 'react';
import Link from 'next/link';
import { 
  Home, Search, Calendar, ShoppingBag, Users, 
  BookOpen, ShoppingCart, DollarSign, Settings, 
  Bell, Filter, Star 
} from 'lucide-react';

export default function CariTutor() {
  // Data dummy untuk daftar tutor sesuai gambar desain
  const tutors = [
    { id: 1, name: 'Bima Putra', subject: 'Matematika', rating: 4.9, reviews: 120, price: 'Rp80.000' },
    { id: 2, name: 'Salsa Nabila', subject: 'Fisika', rating: 4.8, reviews: 98, price: 'Rp75.000' },
    { id: 3, name: 'Rafi Maulana', subject: 'Kimia', rating: 4.7, reviews: 76, price: 'Rp70.000' },
    { id: 4, name: 'Intan Permata', subject: 'Biologi', rating: 4.9, reviews: 110, price: 'Rp65.000' },
    { id: 5, name: 'Dika Wirawan', subject: 'Bahasa Inggris', rating: 4.8, reviews: 89, price: 'Rp70.000' },
    { id: 6, name: 'Mega Lestari', subject: 'Ekonomi', rating: 4.6, reviews: 65, price: 'Rp60.000' },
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
              <li>
                <Link href="/" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Home className="w-5 h-5" /> Dashboard
                </Link>
              </li>
              <li>
                {/* Menu Cari Tutor Aktif */}
                <Link href="/cari-tutor" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium">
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
          <h1 className="text-2xl font-bold text-gray-900">Cari Tutor</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
              <Bell className="w-6 h-6" />
            </button>
            <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white shadow-sm overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rani" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Search Bar & Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center bg-gray-50 rounded-lg px-4 py-2 mb-4">
            <Search className="w-5 h-5 text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Cari mata pelajaran atau keahlian..." 
              className="bg-transparent flex-1 outline-none text-sm"
            />
          </div>
          
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="flex gap-3">
              <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-3 py-2 outline-none">
                <option>Semua Mata Pelajaran</option>
                <option>Matematika</option>
                <option>Fisika</option>
              </select>
              <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-3 py-2 outline-none">
                <option>Harga</option>
              </select>
              <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-3 py-2 outline-none">
                <option>Rating</option>
              </select>
              <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-3 py-2 outline-none">
                <option>Lainnya</option>
              </select>
            </div>
            <button className="flex items-center gap-2 border border-indigo-600 text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-50">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        {/* Grid Tutor */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor) => (
            <div key={tutor.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-indigo-100 rounded-full mb-4 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${tutor.name}`} alt={tutor.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">{tutor.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{tutor.subject}</p>
              
              <div className="flex items-center gap-1 mb-4">
                <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                <span className="text-sm font-bold text-gray-900">{tutor.rating}</span>
                <span className="text-sm text-gray-400">({tutor.reviews})</span>
              </div>
              
              <div className="w-full border-t border-gray-100 pt-4 mb-4">
                <span className="text-lg font-bold text-gray-900">{tutor.price}</span>
                <span className="text-xs text-gray-500"> / jam</span>
              </div>
              
              <Link href="/profil-tutor" className="w-full py-2 border border-indigo-600 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition">
                Lihat Profil
              </Link>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}