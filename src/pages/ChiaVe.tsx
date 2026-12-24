import { useState } from 'react';
import Board from '../components/Board';
import ButtonLink from '../components/ButtonLink';

const steps = [
  { name: 'Lọc nhu cầu', text: 'Ghi lại từng bạn hàng cần đầu số nào. Đầu 42 và 45 đang có hai người cùng cần.' },
  { name: 'Ràng buộc riêng', text: 'Đầu số chỉ một người cần thì giữ cho người đó trước. Bạn hàng C chỉ nhận đầu 48, nên đầu 48 phải dành cho C.' },
  { name: 'Thứ tự ưu tiên', text: 'Đầu 42 và 45 chia theo thứ tự ưu tiên, nên A được trước. B và D mỗi người còn thiếu một phần.' },
  { name: 'Bù phần thiếu', text: 'Phần thiếu được ghi lại rồi bù bằng vé lẻ, để không bạn hàng nào bị thiệt.' },
];

const rules = [
  ['Một đầu số chỉ có một bạn hàng cần', 'Giữ đầu số đó cho họ trước'],
  ['Hai bạn hàng cùng cần một đầu số', 'Chia theo thứ tự ưu tiên'],
  ['Không đủ cặp nguyên để chia', 'Ghi lại phần thiếu, bù bằng vé lẻ'],
  ['Hàng chưa về đủ mà bạn hàng cần sớm', 'Dựng mô phỏng để chia trước, ứng vé cho họ'],
];

export default function ChiaVe() {
  const [step, setStep] = useState(0);
  return (
    <article>
      <header className="wrap case__head">
        <h1>Chuẩn hóa quy trình chia vé</h1>
        <p className="lede">Viết cách chia vé thành quy tắc, để người mới học theo và tự làm được.</p>
        <dl>
          <div><dt>Nơi làm</dt><dd>Đại lý vé số 106</dd></div>
          <div><dt>Thời gian</dt><dd>11/2026 – Nay</dd></div>
          <div><dt>Việc của tôi</dt><dd>Phân tích, viết quy tắc, huấn luyện</dd></div>
        </dl>
      </header>

      <section className="wrap split">
        <h2>Vì sao cần quy tắc</h2>
        <div>
          <p>Đại lý nhận vé số rồi chia cho các bạn hàng. Vé được xếp theo 10 đầu số, từ 40 đến 49. Mỗi bạn hàng cần những đầu số khác nhau, nên không thể chia đều.</p>
          <p>Việc này vốn dựa vào kinh nghiệm của người chia. Muốn người khác làm được, kinh nghiệm đó phải được viết ra.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Bốn bước phân tích</h2>
          <div className="demo">
            <div className="demo__steps">
              {steps.map((s, i) => (
                <button key={s.name} type="button" aria-pressed={i === step} onClick={() => setStep(i)}>{i + 1}. {s.name}</button>
              ))}
            </div>
            <div className="panel">
              <Board step={step} />
              <ul className="key">
                <li><i className="is-need" />Cần</li><li><i className="is-got" />Được chia</li>
                <li><i className="is-short" />Thiếu</li><li><i className="is-spare" />Bù vé lẻ</li>
              </ul>
              <p aria-live="polite">{steps[step].text}</p>
            </div>
          </div>
          <p className="note">Bạn hàng A, B, C, D và số liệu là minh họa, không phải dữ liệu của đại lý.</p>
        </div>
      </section>

      <section className="wrap split">
        <h2>Quy tắc đã viết</h2>
        <table className="rules">
          <thead><tr><th scope="col">Khi</th><th scope="col">Thì</th></tr></thead>
          <tbody>{rules.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="result">
        <div className="wrap">
          <h2>1 nhân viên mới tự chia được vé sau 1 tháng</h2>
          <p>Tôi soạn giáo trình và trực tiếp huấn luyện. Đến nay chưa có phản ánh về chất lượng chia vé.</p>
        </div>
      </section>

      <section className="wrap split">
        <h2>Đang làm tiếp</h2>
        <div>
          <p>Tôi đang hướng dẫn Claude (AI) áp dụng bộ tài liệu này, hướng tới tự động hóa việc chia vé. Phần này chưa chạy thử trong ngày chia vé thật.</p>
          <div className="row"><ButtonLink to="/#lien-he">Liên hệ</ButtonLink><ButtonLink to="/#du-an" quiet>Về trang chính</ButtonLink></div>
        </div>
      </section>
    </article>
  );
}
