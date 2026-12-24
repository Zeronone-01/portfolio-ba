import { Navigate, useParams } from 'react-router-dom';
import ButtonLink from '../components/ButtonLink';
import Shot from '../components/Shot';
import { designs } from '../data/designs';

export default function DesignProject() {
  const { slug } = useParams();
  const i = designs.findIndex((d) => d.slug === slug);
  if (i < 0) return <Navigate to="/design" replace />;
  const p = designs[i];
  const next = designs[(i + 1) % designs.length];
  return (
    <article className="wrap design">
      <ButtonLink to="/design" quiet>Về dự án design</ButtonLink>
      <h1>{p.name}</h1>
      <p className="meta">{p.meta}</p>
      <Shot project={p} />
      <div className="split">
        <h2>Dự án</h2><p>{p.text}</p>
        {p.role && <><h2>Phần tôi làm</h2><p>{p.role}</p></>}
      </div>
      <ButtonLink to={`/design/${next.slug}`}>Dự án tiếp: {next.name}</ButtonLink>
    </article>
  );
}
