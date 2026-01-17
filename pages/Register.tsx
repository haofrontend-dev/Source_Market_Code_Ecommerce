import React from "react";
import { Link } from "react-router-dom";

const Register: React.FC = () => {
  return (
    <div
      className="min-h-[80vh] flex items-center justify-center p-4 py-12 bg-slate-50 dark:bg-slate-950"
    >
      <div
        className="w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl border bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <h1
            className="text-3xl font-extrabold mb-2 text-slate-900 dark:text-slate-100"
          >
            Đăng ký thành viên
          </h1>
          <p
            className="text-sm text-slate-600 dark:text-slate-400"
          >
            Bắt đầu hành trình kỹ thuật số của bạn ngay hôm nay.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label
                className="text-sm font-bold text-slate-700 dark:text-slate-300"
              >
                Họ và tên
              </label>
              <input
                type="text"
                placeholder="Nguyễn Văn A"
                className=" w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary "
              />
            </div>

            <div className="space-y-2">
              <label
                className="text-sm font-bold text-slate-700 dark:text-slate-300"
              >
                Số điện thoại
              </label>
              <input
                type="tel"
                placeholder="09xx xxx xxx"
                className=" w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary "
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-bold text-slate-700 dark:text-slate-300"
            >
              Địa chỉ Email
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              className=" w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary "
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Mật khẩu
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className=" w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary
            "
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Xác nhận mật khẩu
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className=" w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary "
              />
            </div>
          </div>

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="terms"
              className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
            />
            <label
              htmlFor="terms"
              className="text-xs leading-relaxed text-slate-600 dark:text-slate-400"
            >
              Tôi đồng ý với{" "}
              <span className="text-primary font-bold">Điều khoản dịch vụ</span>{" "}
              và{" "}
              <span className="text-primary font-bold">Chính sách bảo mật</span>{" "}
              của Gamikey.
            </label>
          </div>

          <button className=" w-full py-4 rounded-2xl font-bold bg-primary text-white shadow-xl shadow-primary/30 hover:-translate-y-1 transition-all">
            Đăng ký tài khoản
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 pt-8 border-t text-center text-sm border-slate-100 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400">
            Đã có tài khoản?{" "}
            <Link
              to="/login"
              className="text-primary font-bold hover:underline"
            >
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
