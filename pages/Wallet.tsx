
import React, { useState } from 'react';

const Wallet: React.FC = () => {
  const [amount, setAmount] = useState(500000);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col gap-2 mb-8">
        <h1
          className="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-slate-100"
        >
          Nạp tiền vào tài khoản
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Thanh toán an toàn qua ngân hàng với mã QR tự động.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* QR Section */}
        <div className="lg:col-span-5">
          <div
            className="rounded-3xl p-6 shadow-xl border bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-6">
              <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Quét mã VietQR
              </p>
              <span className="material-icons-round text-primary">
                qr_code_2
              </span>
            </div>

            <div
              className="rounded-2xl p-6 mb-6 flex flex-col items-center bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-primary/30"
            >
              <div className="bg-white p-4 rounded-xl shadow-inner mb-4">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GAMIKEY-TRANSFER-NAP-USER123"
                  alt="QR Code"
                  className="w-48 h-48"
                />
              </div>
              <p
                className="text-xs uppercase tracking-widest font-medium text-slate-500 dark:text-slate-400"
              >
                Sử dụng app ngân hàng để quét
              </p>
            </div>

            <div className="space-y-4">
              <div
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800"
              >
                <p
                  className="text-[10px] uppercase font-bold mb-1 text-slate-500 dark:text-slate-400"
                >
                  Chủ tài khoản
                </p>
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  NGUYEN VAN A
                </p>
              </div>

              <div
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800"
              >
                <p
                  className="text-[10px] uppercase font-bold mb-1 text-slate-500 dark:text-slate-400"
                >
                  Số tài khoản
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-black text-primary">1234567890</p>
                  <button
                    onClick={() => handleCopy("1234567890")}
                    className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
                  >
                    <span className="material-icons-round text-sm">
                      content_copy
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Amount & Form */}
        <div className="lg:col-span-7 space-y-6">
          <div
            className="rounded-3xl p-8 shadow-xl border bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700"
          >
            <div className="space-y-6">
              <div>
                <label
                  className="block text-base font-bold mb-3 text-slate-900 dark:text-slate-100"
                >
                  Số tiền nạp (VND)
                </label>

                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className=" w-full h-14 px-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-2xl font-black text-primary focus:outline-none focus:ring-2 focus:ring-primary "
                />

                <div className="flex gap-2 flex-wrap mt-4">
                  {[50000, 100000, 200000, 500000, 1000000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all
                    ${
                      amount === val ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                        : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary"
                    }
                  `}
                    >
                      {new Intl.NumberFormat("vi-VN").format(val)}đ
                    </button>
                  ))}
                </div>
              </div>

              {/* Transfer content */}
              <div
                className="p-6 rounded-2xl bg-primary/5 border border-primary/30"
              >
                <div className="flex items-center justify-between mb-2">
                  <label
                    className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Nội dung chuyển khoản
                  </label>
                  <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full font-bold">
                    QUAN TRỌNG
                  </span>
                </div>

                <div
                  className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <span className="text-xl font-mono font-bold tracking-widest text-primary">
                    NAP USER123
                  </span>
                  <button
                    onClick={() => handleCopy("NAP USER123")}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold shadow-md hover:scale-105 transition-all"
                  >
                    <span className="material-icons-round text-sm">
                      content_copy
                    </span>
                    Sao chép
                  </button>
                </div>
              </div>

              <button
                className="w-full h-14 rounded-2xl font-bold text-lg bg-slate-900 dark:bg-primary text-white shadow-xl shadow-primary/30 hover:-translate-y-1 transition-all"
              >
                Tôi đã hoàn tất chuyển tiền
              </button>
            </div>
          </div>

          {/* Note */}
          <div
            className="flex gap-4 p-6 rounded-r-3xl border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/10"
          >
            <span className="material-icons-round text-amber-500">info</span>
            <div className="space-y-1">
              <p
                className="font-bold text-sm text-amber-900 dark:text-amber-400"
              >
                Lưu ý khi nạp tiền:
              </p>
              <ul
                className="text-xs list-disc list-inside space-y-1 text-amber-800/80 dark:text-amber-400/80"
              >
                <li>Vui lòng nhập đúng nội dung chuyển khoản.</li>
                <li>Thời gian xử lý từ 1–5 phút.</li>
                <li>Quá 15 phút vui lòng liên hệ CSKH.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
