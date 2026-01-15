
'use client';

import React, { useState } from 'react';

export default function WalletPage() {
  const [amount, setAmount] = useState(500000);

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-black mb-8">Nạp tiền vào tài khoản</h1>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GAMIKEY-${amount}`} 
            alt="QR Code" 
            className="w-48 h-48 mx-auto mb-6"
          />
          <p className="text-center font-bold">Quét mã để thanh toán</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl space-y-6">
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-xl text-2xl font-bold text-primary"
          />
          <button className="w-full bg-primary text-white py-4 rounded-xl font-bold">Xác nhận nạp tiền</button>
        </div>
      </div>
    </div>
  );
}
