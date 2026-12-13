import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Header } from "./components/Header";
import { IssueTile } from "./components/IssueTile";
import cover40 from "../assets/covers/40.webp";
import cover39 from "../assets/covers/39.webp";
import cover38 from "../assets/covers/38.webp";
import cover37 from "../assets/covers/37.webp";
import cover36 from "../assets/covers/36.webp";
import cover35 from "../assets/covers/35.webp";
import cover34 from "../assets/covers/34.webp";
import cover33 from "../assets/covers/33.webp";

const issues = [
  { number: 40, headline: "AI & the Antichrist", image: cover40, angle: -4 },
  { number: 39, headline: "Claustrophobic Metaphysics", image: cover39, angle: 2.7 },
  { number: 38, headline: "The End of the End of Extreme Poverty", image: cover38, angle: -2.3 },
  { number: 37, headline: "Can We Still be Humans?", image: cover37, angle: 3.9 },
  { number: 36, headline: "The Next Pope", image: cover36, angle: 2.5 },
  { number: 35, headline: "Everything is a Game", image: cover35, angle: -3.5 },
  { number: 34, headline: "The Dangers of the Hackneyed Dangers of Social Media", image: cover34, angle: 3 },
  { number: 33, headline: "Artificializing Intelligence", image: cover33, angle: -2.3 },
];

const archiveUrl = "https://www.epistemeengine.com/s/around-the-web";
const instagram = "https://www.instagram.com/epistemeengine/";
const works = [
  { title: "The Epsilon", description: "A guide to AI", href: "https://theepsilon.substack.com" },
  { title: "Wander: Plans Are Overrated", description: "A memoir-essay", href: "https://epistemeengine.gumroad.com/l/wander" },
  { title: "eE Instagram", description: "Books and bite-sized ideas", href: instagram },
];

export default function App() {
  return (
    <div className="archive" id="top">
      <Header />
      <main>
        <section className="issues" aria-label="Issues">
          {issues.map(({ number, image, angle, headline }, index) => (
            <IssueTile
              key={number}
              title={`Issue ${number}`}
              href={`https://www.epistemeengine.com/p/around-the-web-${number}`}
              image={image}
              headline={headline}
              angle={angle}
              latest={index === 0}
            />
          ))}
          <IssueTile title="All issues" href={archiveUrl} angle={3.33} />
        </section>
        <a className="browse" href={archiveUrl} target="_blank" rel="noopener noreferrer">
          Browse all issues <ArrowUpRight size={44} aria-hidden="true" />
        </a>
        <section className="works">
          <h2 className="mono">Also by Olatomiwa Bifarin</h2>
          {works.map(({ title, description, href }) => (
            <a key={title} href={href} target="_blank" rel="noopener noreferrer">
              <h3>{title} <ArrowUpRight aria-hidden="true" /></h3>
              <p>{description}</p>
            </a>
          ))}
        </section>
      </main>
      <footer className="mono">
        <nav aria-label="Social">
          <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://x.com/BifarinTheFifth" target="_blank" rel="noopener noreferrer">X</a>
          <a href="https://substack.com/@bifarin" target="_blank" rel="noopener noreferrer">Substack</a>
        </nav>
        <a href="#top" aria-label="Back to top">
          <span>Back to top</span> <ArrowUp size={22} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
