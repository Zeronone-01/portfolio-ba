import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ChiaVe from './pages/ChiaVe';
import Design from './pages/Design';
import DesignProject from './pages/DesignProject';
import { designs } from './data/designs';

const titles: Record<string, string> = {
  '/chia-ve': 'Chuẩn hóa quy trình chia vé',
  '/design': 'Dự án design',
  ...Object.fromEntries(designs.map((d) => [`/design/${d.slug}`, d.name])),
};

/* New page starts at the top; "/#lien-he" style links land on their section. */
function PageScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    document.title = `${titles[pathname] ?? 'Trần Thanh Tuấn Khoa'} | Business Analyst`;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  return (
    <>
      <PageScroll />
      <Header />
      <main>
        <Routes>
          <Route path="/chia-ve" element={<ChiaVe />} />
          <Route path="/design" element={<Design />} />
          <Route path="/design/:slug" element={<DesignProject />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="foot wrap">© 2026 Trần Thanh Tuấn Khoa</footer>
    </>
  );
}
