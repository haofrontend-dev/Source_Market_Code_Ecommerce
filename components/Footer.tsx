
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <span className="material-icons-round text-white">gamepad</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">GAMIKEY<span className="text-primary">.</span></span>
            </div>
            <p className="text-sm leading-relaxed">
              Gamikey - Cửa hàng cung cấp tài khoản premium, phần mềm bản quyền hàng đầu tại Việt Nam. Uy tín, nhanh chóng, giá rẻ nhất thị trường.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><span className="material-icons-round">facebook</span></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><span className="material-icons-round">telegram</span></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><span className="material-icons-round">email</span></a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Về chúng tôi</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Giới thiệu</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Điều khoản dịch vụ</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Chính sách bảo mật</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Chính sách hoàn tiền</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Sản phẩm bán chạy</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">• Spotify Premium 1 Năm</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">• Netflix Premium 4K</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">• Youtube Premium Chính Chủ</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">• Canva Pro Giá Rẻ</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Thanh toán & Đánh giá</h4>
            <div className="bg-slate-800 p-4 rounded-2xl flex flex-wrap gap-3">
              <span className="material-icons-round text-3xl opacity-50">payment</span>
              <span className="material-icons-round text-3xl opacity-50">account_balance</span>
              <span className="material-icons-round text-3xl opacity-50">credit_card</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-2xl">
              <div className="flex items-center gap-1 mb-1">
                {[1,2,3,4,5].map(i => <span key={i} className="material-icons-round text-yellow-400 text-sm">star</span>)}
                <span className="text-white text-xs font-bold ml-2">4.9/5</span>
              </div>
              <p className="text-[10px]">Dựa trên 17.789 lượt đánh giá từ khách hàng.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 Gamikey. Bảo lưu mọi quyền.</p>
          <div className="flex items-center gap-2">
            <span className="material-icons-round text-sm text-green-500">lock</span>
            Thanh toán được bảo mật 256-bit SSL
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
