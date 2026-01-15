
'use client';

import React from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-slate-100 dark:border-slate-700">
        <h1 className="text-3xl font-extrabold text-center mb-10">Đăng ký thành viên</h1>
        <form className="space-y-6">
          <input className="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-xl" placeholder="Họ và tên" />
          <input className="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-xl" placeholder="Email" />
          <input className="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-xl" type="password" placeholder="Mật khẩu" />
          <button className="w-full bg-primary text-white py-4 rounded-xl font-bold">Đăng ký ngay</button>
        </form>
        <p className="mt-8 text-center text-sm text-slate-500">Đã có tài khoản? <Link href="/login" className="text-primary font-bold">Đăng nhập</Link></p>
      </div>
    </div>
  );
}
