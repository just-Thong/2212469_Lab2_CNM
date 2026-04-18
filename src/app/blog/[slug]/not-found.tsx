import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-16 border border-slate-200 text-center max-w-3xl mx-auto">
      <div className="text-8xl font-black text-slate-200 mb-6 font-mono">404</div>
      <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Không tìm thấy bài viết</h2>
      <p className="text-lg text-slate-500 mb-10">Rất tiếc, bài viết bạn yêu cầu không tồn tại hoặc đã bị xóa.</p>
      <Link href="/blog" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Trở về danh sách Blog
      </Link>
    </div>
  );
}
