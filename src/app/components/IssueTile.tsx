import type { CSSProperties } from "react";
import { ArrowUpRight, Globe } from "lucide-react";

type IssueTileProps = {
  title: string;
  href: string;
  angle: number;
  image?: string;
  headline?: string;
  latest?: boolean;
};

export function IssueTile({ title, href, angle, image, headline, latest }: IssueTileProps) {
  return (
    <a
      className={`issue${latest ? " latest" : ""}${image ? "" : " archive-tile"}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ "--tilt": `${angle}deg` } as CSSProperties}
    >
      <span className="cover-space">
        <span className="cover">
          {image ? (
            <img src={image} alt={headline} width="880" height="1100" loading={latest ? "eager" : "lazy"} />
          ) : (
            <Globe className="globe" aria-hidden="true" />
          )}
        </span>
      </span>
      <span className="caption">
        {title}
        {latest && <span className="mono sticker">Latest</span>}
        <ArrowUpRight strokeWidth={1.9} aria-hidden="true" />
      </span>
    </a>
  );
}
