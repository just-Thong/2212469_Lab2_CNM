import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <div className="container mx-auto px-4 flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="text-9xl font-black text-slate-200 mb-6 font-mono">404</div>
      <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Trang không tồn tại</h2>
      <p className="text-lg text-slate-500 mb-10 max-w-lg mx-auto">
        Đường dẫn bạn truy cập có thể đã bị thay đổi, xóa bỏ hoặc không bao giờ tồn tại.
      </p>
      <Link href="/" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Quay lại Trang Chủ
      </Link>
    </div>
  );
}
