import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Board from '../components/Board';
import Lightbox from '../components/Lightbox';
import ProjectSlider, { type Slide } from '../components/ProjectSlider';
import usePageTurn from '../components/usePageTurn';
import { cvUrl } from '../cv';
import { designs } from '../data/designs';
import pkaakBanner from '../../imgs/pkaak-banner.webp';
import meisterBanner from '../../imgs/the-meister-banner.webp';

const webs = ['pkaak', 'the-meister'].map((slug) => designs.find((d) => d.slug === slug)!);
const photos = webs.map((d) => ({ src: d.img, alt: d.alt, name: d.name }));
const banners: Record<string, string> = { pkaak: pkaakBanner, 'the-meister': meisterBanner };

export default function Home() {
  const [zoom, setZoom] = useState<number | null>(null);
  const second = useRef<HTMLDivElement>(null);
  usePageTurn(second);
  const slides: Slide[] = [
    ...webs.map((d, i) => ({
      name: d.name,
      pic: (
        <button type="button" className={`item__pic item__pic--${d.slug}`} aria-label={`Xem trang chủ ${d.name} cỡ lớn`} onClick={() => setZoom(i)}>
          <img src={banners[d.slug]} alt="" />
        </button>
      ),
      body: (
        <>
          <p>{d.meta}</p>
          <p>{d.text}{d.role && <><br />{d.role}</>}</p>
        </>
      ),
    })),
    {
      name: 'Chuẩn hóa quy trình chia vé',
      pic: (
        <div className="item__pic item__pic--board"><Board step={2} /></div>
      ),
      body: (
        <>
          <p>Dự án BA, Đại lý vé số 106, 11/2026 – Nay</p>
          <p>Phân tích nhu cầu, thứ tự ưu tiên và ràng buộc riêng của từng bạn hàng, rồi viết thành quy tắc và quy trình có thể chuyển giao. Một nhân viên mới đã tự chia được vé sau 1 tháng.</p>
          <p className="note">Bảng trên là minh họa, không phải số liệu của đại lý. <Link to="/chia-ve">Đọc bài phân tích</Link></p>
        </>
      ),
    },
    {
      name: 'Hệ thống quản lý thư viện',
      pic: (
        <ul className="item__pic item__pic--list">
          <li>Xác thực và bảo mật</li><li>Kiểm kê và điều chỉnh</li><li>Mượn trả sách</li>
        </ul>
      ),
      body: (
        <>
          <p>Dự án BA, nhóm 4 người, trưởng nhóm, đồ án Rikkei Academy, 10/2026 – 01/2027</p>
          <p>Chia việc, dẫn họp, rà soát bài của nhóm và làm việc với giảng viên. Phụ trách yêu cầu cho 3 chức năng trên. Nhóm đã hoàn thành BRD và URD, đang viết SRS.</p>
        </>
      ),
    },
  ];
  return (
    <div className="home">
      <div className="home__first wrap">
        <aside className="me">
          <div>
            <h1><span>Hi, My name is</span> Khoa<br />Trần Thanh Tuấn</h1>
            <p>Business Analyst Intern. 4 năm điều phối vận hành, có nền tảng UX/UI.</p>
          </div>
          <div className="me__btns">
            <a className="btn" href={cvUrl} target="_blank" rel="noopener noreferrer">Xem CV</a>
            <a className="btn" href="mailto:khoatranthanhz@gmail.com">Gửi email</a>
          </div>
        </aside>

        <ProjectSlider slides={slides} hold={zoom !== null} />
      </div>

      <div className="home__second wrap" ref={second}>
        <section id="ho-so" className="profile">
          <h2>Hồ sơ</h2>
          <div>
            <h3>Kinh nghiệm</h3>
            <p><b>Nhân viên điều phối vận hành kho vé</b><br />Đại lý vé số 106, 2022 – 2026</p>
            <p><b>Điều phối và tư vấn thiết kế</b><br />Freelance, dự án logo cho trung tâm luyện thi, 11/2026 – 12/2026</p>
          </div>
          <div>
            <h3>Học vấn</h3>
            <p><b>Khóa Business Analyst</b><br />Rikkei Academy, 09/2026 – 01/2027</p>
            <p><b>Chuyên viên thiết kế UX/UI</b><br />DAS, 2024 – 2025</p>
            <p><b>Chuyên viên thiết kế đồ họa</b><br />FPT Arena Multimedia, 2023 – 2024</p>
            <p><b>Cử nhân Kinh doanh Quốc tế</b><br />Đại học RMIT Việt Nam, 2017 – 2019</p>
          </div>
          <div>
            <h3>Kỹ năng</h3>
            <p><b>Phân tích</b><br />BRD, URD, Use Case, BPMN, Flowchart, quy tắc nghiệp vụ, nghiên cứu người dùng</p>
            <p><b>Công cụ</b><br />Excel, MISA (cơ bản), Figma, HTML, CSS, Bootstrap</p>
            <p><b>Tiếng Anh</b><br />IELTS 6.5 (2017)</p>
          </div>
        </section>

        <p className="more"><Link to="/design">Xem thêm dự án design: Musikazz, Akuna, AeroStar</Link></p>

        <section id="lien-he" className="contact">
          <h2>Thông tin liên hệ</h2>
          <ul>
            <li>Email <a href="mailto:khoatranthanhz@gmail.com">khoatranthanhz@gmail.com</a></li>
            <li>LinkedIn <a href="https://www.linkedin.com/in/khoa-tran-zeronone/" target="_blank" rel="noopener noreferrer">khoa-tran-zeronone</a></li>
            <li>GitHub <a href="https://github.com/Zeronone-01" target="_blank" rel="noopener noreferrer">Zeronone-01</a></li>
            <li>Behance <a href="https://www.behance.net/khoatrantha1" target="_blank" rel="noopener noreferrer">khoatrantha1</a></li>
            <li>Khu vực <span>Gò Vấp, TP.HCM</span></li>
          </ul>
        </section>
      </div>
      <Lightbox photos={photos} index={zoom} onChange={setZoom} />
    </div>
  );
}
