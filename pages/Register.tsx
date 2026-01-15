
import React from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-2xl bg-white dark:bg-card-dark rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-slate-100 dark:border-slate-800">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Đăng ký thành viên</h1>
          <p className="text-slate-500 text-sm">Bắt đầu hành trình kỹ thuật số của bạn ngay hôm nay.</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Họ và tên</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary text-sm" 
                placeholder="Nguyễn Văn A" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Số điện thoại</label>
              <input 
                type="tel" 
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary text-sm" 
                placeholder="09xx xxx xxx" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Địa chỉ Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary text-sm" 
              placeholder="name@example.com" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Mật khẩu</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary text-sm" 
                placeholder="••••••••" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Xác nhận mật khẩu</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary text-sm" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <div className="flex items-start gap-2">
            <input type="checkbox" id="terms" className="mt-1 rounded text-primary focus:ring-primary" />
            <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed">
              Tôi đồng ý với <span className="text-primary font-bold">Điều khoản dịch vụ</span> và <span className="text-primary font-bold">Chính sách bảo mật</span> của Gamikey.
            </label>
          </div>

          <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all">
            Đăng ký tài khoản
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-sm">
          <p className="text-slate-500">Đã có tài khoản? <Link to="/login" className="text-primary font-bold hover:underline">Đăng nhập</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
