export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
}

export const posts: Post[] = [
  {
    slug: 'hieu-ve-react-server-components',
    title: 'Hiểu về React Server Components',
    excerpt: 'Tìm hiểu sâu về React Server Components (RSC) và cách chúng hoạt động trong Next.js App Router.',
    content: 'React Server Components cho phép render các component của React trên server, chỉ gửi những HTML cần thiết về client. Điều này giúp giảm thiểu dung lượng JavaScript bundle và cải thiện đáng kể hiệu suất trang web...',
    date: '10/12/2023',
    author: 'Huy Thông'
  },
  {
    slug: 'toi-uu-hieu-suat-web',
    title: 'Tối ưu hóa hiệu suất ứng dụng Web',
    excerpt: 'Các kỹ thuật và công cụ cần thiết để đo lường và cải thiện Web Vitals.',
    content: 'Hiệu suất trang web là một yếu tố quan trọng trong trải nghiệm người dùng. Trong bài viết này, chúng ta sẽ tìm hiểu về Core Web Vitals (LCP, FID, CLS) và các chiến lược caching, lazy loading, và nén tài nguyên...',
    date: '05/01/2024',
    author: 'Huy Thông'
  },
  {
    slug: 'xay-dung-api-voi-nodejs',
    title: 'Xây dựng RESTful API chuẩn mực với Node.js',
    excerpt: 'Hướng dẫn thiết kế và phát triển API backend mạnh mẽ, an toàn với Express và MongoDB.',
    content: 'Một API tốt cần tuân thủ các nguyên tắc REST, xử lý lỗi chuẩn mực và bảo mật tốt. Bài viết này hướng dẫn cách cấu trúc project, validation, authentication với JWT và viết test...',
    date: '20/02/2024',
    author: 'Huy Thông'
  },
  {
    slug: 'tuong-lai-cua-ai-trong-lap-trinh',
    title: 'Tương lai của AI trong phát triển phần mềm',
    excerpt: 'AI đang thay đổi cách chúng ta viết code. Kỹ sư phần mềm cần chuẩn bị gì?',
    content: 'Sự ra đời của GitHub Copilot và ChatGPT đã tạo ra một làn sóng mới trong việc hỗ trợ lập trình. Tuy nhiên, AI sẽ không thay thế hoàn toàn kỹ sư mà sẽ là một công cụ đắc lực giúp tăng tốc quá trình phát triển...',
    date: '18/04/2024',
    author: 'Huy Thông'
  }
];

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  // Simulate network delay to test loading states
  await new Promise(resolve => setTimeout(resolve, 800));
  return posts.find((post) => post.slug === slug);
}
