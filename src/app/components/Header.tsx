import { ArrowUpRight, Globe } from "lucide-react";

export function Header() {
  return (
    <header>
      <h1 className="masthead">
        <Globe className="globe" aria-hidden="true" />
        Around the Web
      </h1>
      <div className="intro">
        <p>
          Things to read and watch from across the internet, curated by{" "}
          <a href="https://www.bifarin.me" target="_blank" rel="noopener noreferrer">
            Olatomiwa Bifarin
          </a>.
        </p>
        <a className="mono" href="https://www.epistemeengine.com/" target="_blank" rel="noopener noreferrer">
          Visit blog <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
