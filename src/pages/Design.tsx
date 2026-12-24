import ButtonLink from '../components/ButtonLink';
import ProjectSelect from '../components/ProjectSelect';
import { designs } from '../data/designs';

export default function Design() {
  return (
    <div className="wrap design">
      <ButtonLink to="/" quiet>Về trang BA</ButtonLink>
      <h1>Dự án design</h1>
      <p className="lede">Các dự án tôi làm trước khi chuyển sang BA.</p>
      <ProjectSelect list={designs} />
      <p>Xem thêm trên <a href="https://www.behance.net/khoatrantha1" target="_blank" rel="noopener noreferrer">Behance</a>.</p>
    </div>
  );
}
