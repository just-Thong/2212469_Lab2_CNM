export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "portfolio-nextjs",
    title: "Portfolio Cá Nhân",
    description: "Trang web portfolio và blog cá nhân được xây dựng với kiến trúc hiện đại của Next.js App Router, kết hợp Tailwind CSS để tối ưu giao diện và TypeScript để đảm bảo tính an toàn kiểu dữ liệu.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/just-Thong/portfolio"
  },
  {
    id: "e-commerce-api",
    title: "Microservices E-Commerce API",
    description: "Hệ thống backend mạnh mẽ cho nền tảng thương mại điện tử, thiết kế theo kiến trúc microservices. Bao gồm quản lý người dùng (JWT, OAuth), quản lý sản phẩm, giỏ hàng và xử lý thanh toán.",
    technologies: ["Node.js", "Express", "MongoDB", "Redis", "Docker"],
  },
  {
    id: "system-monitor",
    title: "Real-time System Monitor",
    description: "Bảng điều khiển theo dõi tài nguyên hệ thống theo thời gian thực (CPU, RAM, Network). Dữ liệu được truyền qua WebSockets và hiển thị bằng biểu đồ tương tác.",
    technologies: ["React", "Socket.io", "Chart.js", "Python"],
  }
];

export async function getProjectById(id: string): Promise<Project | undefined> {
  return projects.find((project) => project.id === id);
}
