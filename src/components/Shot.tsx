import type { DesignProject } from '../data/designs';

export default function Shot({ project: p }: { project: DesignProject }) {
  return <img className="shot" src={p.img} alt={p.alt} width="1600" height="900" />;
}
