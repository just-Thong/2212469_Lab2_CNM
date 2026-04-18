import Link from 'next/link';
import { posts } from '@/data/posts';

export default function BlogList() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Bài Viết Mới Nhất</h1>
        <div className="h-px bg-slate-200 flex-1"></div>
      </div>
      <div className="space-y-6">
        {posts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug} className="block group">
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-200 p-6">
              <h2 className="text-2xl font-bold mb-2 text-slate-900 group-hover:text-indigo-600 transition-colors">{post.title}</h2>
              <div className="flex items-center text-sm font-mono text-slate-500 mb-4 gap-3">
                <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600">{post.author}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              <p className="text-slate-600 mb-2">{post.excerpt}</p>
              <span className="inline-block mt-2 text-indigo-600 font-medium font-mono text-sm group-hover:translate-x-1 transition-transform">Đọc tiếp →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
