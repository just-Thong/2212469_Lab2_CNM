'use client';

import { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Giả lập gọi API gửi tin nhắn
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Tự động ẩn thông báo sau 5 giây
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
      <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Liên Hệ</h1>
      <p className="text-lg text-slate-600 mb-10">
        Bạn có dự án cần hợp tác hoặc chỉ muốn trò chuyện về công nghệ? Hãy để lại lời nhắn!
      </p>
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200 hover:shadow-md transition relative">
        {isSuccess ? (
          <div className="absolute inset-0 bg-white rounded-2xl z-10 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Gửi thành công!</h3>
            <p className="text-slate-600">Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi sớm nhất có thể.</p>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Họ và Tên</label>
              <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 p-2.5 transition outline-none" placeholder="Nguyễn Văn A" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 p-2.5 transition outline-none" placeholder="email@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề</label>
            <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 p-2.5 transition outline-none" placeholder="Chủ đề cuộc trò chuyện" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nội dung</label>
            <textarea required className="w-full bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 p-2.5 transition outline-none" rows={5} placeholder="Nội dung tin nhắn..."></textarea>
          </div>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full text-white font-medium py-3 px-4 rounded-lg transition shadow-sm ${isSubmitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200 flex items-center justify-center gap-2'}`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Đang gửi...
              </>
            ) : 'Gửi Tin Nhắn'}
          </button>
        </form>
      </div>
    </div>
  );
}
