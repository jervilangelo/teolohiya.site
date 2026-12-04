import { Photo } from "./photo";

export function EditionCover({ title, author, path, color, eager = false }: {
  title: string;
  author: string;
  path?: string;
  color: string;
  eager?: boolean;
}) {
  const fallback = (
    <span className="cover-fallback" style={{ background: color }}>
      <span className="serif text-lg leading-tight">{title}</span>
      <span className="text-xs">{author}</span>
    </span>
  );
  return (
    <div className="cover-frame">
      {path ? <Photo path={path} alt="" className="cover-image" eager={eager} fallback={fallback} /> : fallback}
    </div>
  );
}
