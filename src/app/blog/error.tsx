'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-rose-50 text-rose-900 p-8 rounded-2xl border border-rose-200 text-center max-w-xl mx-auto mt-10">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-3">Đã xảy ra lỗi hệ thống!</h2>
      <p className="mb-8 text-rose-700">Chúng tôi không thể tải danh sách bài viết. Vui lòng thử lại sau.</p>
      <button
        onClick={() => reset()}
        className="bg-rose-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-rose-700 transition shadow-sm shadow-rose-200"
      >
        Thử lại ngay
      </button>
    </div>
  );
}
