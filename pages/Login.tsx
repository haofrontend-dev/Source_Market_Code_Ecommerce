
import React from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white dark:bg-card-dark rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100 dark:border-slate-800">
        <div className="hidden lg:block lg:w-1/2 relative bg-slate-900">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000" alt="Login bg" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 p-12 flex flex-col justify-end text-white">
            <h2 className="text-4xl font-black mb-4">Mở khóa sức mạnh<br/>của <span className="text-primary">GAMIKEY</span></h2>
            <p className="text-slate-300">Tham gia cùng hơn 50.000 người dùng sở hữu những tài khoản giải trí và làm việc cao cấp nhất.</p>
          </div>
        </div>
        
        <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Đăng nhập</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Chào mừng bạn quay trở lại với Marketplace của chúng tôi.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email hoặc Số điện thoại</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">alternate_email</span>
                <input 
                  type="text" 
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary transition-all text-sm" 
                  placeholder="name@example.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Mật khẩu</label>
                <a href="#" className="text-xs text-primary font-bold hover:underline">Quên mật khẩu?</a>
              </div>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock_open</span>
                <input 
                  type="password" 
                  className="w-full pl-12 pr-12 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-primary transition-all text-sm" 
                  placeholder="••••••••" 
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary">
                  <span className="material-icons-round">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="rounded text-primary focus:ring-primary" />
              <label htmlFor="remember" className="text-xs text-slate-500 select-none">Ghi nhớ đăng nhập</label>
            </div>

            <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all">
              Đăng nhập
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <p className="text-slate-500">Chưa có tài khoản? <Link to="/register" className="text-primary font-bold hover:underline">Đăng ký ngay</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
