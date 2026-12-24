/* Sample data only: buyers and needs are invented, the method is the real one. */
const heads = [40, 41, 42, 43, 44, 45, 46, 47, 48, 49];
const needs: Record<string, number[]> = { A: [40, 42, 45], B: [42, 43, 47], C: [48], D: [44, 45, 46] };
const buyers = Object.keys(needs);
const spare: Record<string, number> = { B: 41, D: 49 };

type Cell = '' | 'need' | 'got' | 'short' | 'spare';
const words: Record<Cell, string> = { '': 'không', need: 'cần', got: 'được chia', short: 'thiếu', spare: 'bù vé lẻ' };

/* step 0 needs · 1 heads only one buyer wants · 2 priority A→D on shared heads · 3 shortages made up */
function cell(buyer: string, head: number, step: number): Cell {
  if (step === 3 && spare[buyer] === head) return 'spare';
  if (!needs[buyer].includes(head)) return '';
  const rivals = buyers.filter((b) => needs[b].includes(head));
  if (rivals.length === 1) return step >= 1 ? 'got' : 'need';
  if (step < 2) return 'need';
  return rivals[0] === buyer ? 'got' : 'short';
}

export default function Board({ step }: { step: number }) {
  return (
    <table className="board">
      <caption className="sr">Bảng minh họa chia 10 đầu số cho 4 bạn hàng</caption>
      <thead>
        <tr><td />{heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
      </thead>
      <tbody>
        {buyers.map((b) => (
          <tr key={b}>
            <th scope="row">{b}</th>
            {heads.map((h) => {
              const c = cell(b, h, step);
              return <td key={h}><i className={c && `is-${c}`}><span className="sr">{words[c]}</span></i></td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
