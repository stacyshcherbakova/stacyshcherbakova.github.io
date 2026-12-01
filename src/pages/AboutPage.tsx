import { site } from '../data/content';

export function AboutPage() {
  return (
    <section className="page-card">
      <p>{site.intro}</p>
      <p>
        <strong>
          Interested in building AI Scientists and Robot Scientists to accelerate scientific discovery, while also exploring how AI can partially automate web-based research and operational workflows.
        </strong>
      </p>
    </section>
  );
}
