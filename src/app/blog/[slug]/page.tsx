import { getPostBySlug, posts } from '@/data/posts';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-slate-200">
      <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">{post.title}</h1>
      <div className="flex items-center font-mono text-sm text-slate-500 mb-10 pb-10 border-b border-slate-100 gap-4">
        <span className="bg-slate-100 px-3 py-1 rounded-md text-slate-700 font-medium">{post.author}</span>
        <span>•</span>
        <span>{post.date}</span>
      </div>
      <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-lg">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index} className="mb-6">{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
