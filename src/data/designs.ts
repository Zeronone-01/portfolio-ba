import pkaak from '../../imgs/pkaak.webp';
import meister from '../../imgs/the-meister.webp';
import musikazz from '../../imgs/musikazz.webp';
import akuna from '../../imgs/akuna.webp';
import aerostar from '../../imgs/aerostar.webp';

export interface DesignProject {
  slug: string;
  name: string;
  kind: 'App' | 'Web';
  meta: string;
  text: string;
  /** What Khoa did himself, only where he has confirmed it. */
  role?: string;
  img: string;
  alt: string;
}

export const designs: DesignProject[] = [
  { slug: 'musikazz', name: 'Musikazz', kind: 'App', meta: 'App di động, tự làm một mình, Figma', text: 'App nhận diện bài hát đang phát, chăm chút cho vài giây app đang lắng nghe.', role: 'Làm toàn bộ, từ wireframe đến giao diện.', img: musikazz, alt: 'Màn hình mở đầu của app Musikazz' },
  { slug: 'pkaak', name: 'PKAAK', kind: 'Web', meta: 'Đồ án nhóm FPT Arena, 2024, HTML/CSS/JS', text: 'Web bán lẻ iPhone.', role: 'Tự làm trang chủ và trang đăng ký. Các trang còn lại do bạn cùng nhóm làm.', img: pkaak, alt: 'Trang chủ PKAAK: banner AirPods và danh mục sản phẩm' },
  { slug: 'the-meister', name: 'The Meister', kind: 'Web', meta: 'Đồ án FPT Arena, 2024, HTML/CSS/JS', text: 'Web bán mô hình Gundam, gồm trang chủ, danh sách, chi tiết sản phẩm và menu nhiều tầng.', img: meister, alt: 'Trang chủ The Meister: thanh tìm kiếm và banner mô hình Gundam' },
  { slug: 'akuna', name: 'Akuna', kind: 'Web', meta: 'Làm nhóm, Figma', text: 'Web nhà hàng fine-dining, phong cách minimal pha chút độc lạ mang cá tính của đầu bếp.', img: akuna, alt: 'Trang chủ Akuna trên máy tính xách tay' },
  { slug: 'aerostar', name: 'AeroStar', kind: 'Web', meta: 'Làm nhóm, Figma', text: 'Web công ty điện gió, định hướng UX/UI.', img: aerostar, alt: 'Trang chủ AeroStar: tua-bin gió trên nền xanh' },
];
