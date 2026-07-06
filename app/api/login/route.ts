import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'Email dan password wajib diisi!' }, { status: 400 });
    }

    // Membaca URL rahasia dari file .env.local
    const sql = neon(process.env.DATABASE_URL!);

    // Mencari data user di database Neon
    const rows = await sql`
      SELECT id, nama, email, role 
      FROM users 
      WHERE email = ${email} AND password = ${password}
    `;

    // Jika data cocok
    if (rows.length > 0) {
      return NextResponse.json({ success: true, message: 'Login berhasil!', data: rows[0] });
    } else {
      // Jika data tidak cocok
      return NextResponse.json({ success: false, message: 'Email atau kata sandi salah!' }, { status: 401 });
    }
    
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, message: 'Gagal terhubung ke database awan' }, { status: 500 });
  }
}