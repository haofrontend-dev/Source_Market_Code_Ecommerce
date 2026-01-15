
'use client';

import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100 dark:border-slate-700">
        <div className="hidden lg:block lg:w-1/2 relative bg-slate-900">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000" alt="Login bg" className="w-full h-full object-cover opacity-50" />
        </div>
        <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <h1 className="text-3xl font-extrabold mb-8">Đăng nhập</h1>
          <form className="space-y-6">
            <input className="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-xl" placeholder="Email" />
            <input className="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-xl" type="password" placeholder="Mật khẩu" />
            <button className="w-full bg-primary text-white py-4 rounded-xl font-bold">Đăng nhập</button>
          </form>
          <p className="mt-8 text-center text-sm text-slate-500">Chưa có tài khoản? <Link href="/register" className="text-primary font-bold">Đăng ký ngay</Link></p>
        </div>
      </div>
    </div>
  );
}
