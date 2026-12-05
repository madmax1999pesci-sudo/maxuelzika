const REPO = 'https://github.com/madmax1999pesci-sudo/maxuelzika';

const GROUPS = [
  {
    title: 'This project',
    links: [
      { name: 'GitHub repository', url: REPO, why: 'All the code, docs and history.' },
      { name: 'Problem statement', url: `${REPO}/blob/main/docs/problem.md`, why: 'The business, the manual process and what version 1 must do.' },
      { name: 'Pricing rules', url: `${REPO}/blob/main/docs/pricing-rules.md`, why: 'Every rule the quote engine applies.' },
      { name: 'Market research', url: `${REPO}/tree/main/docs/research`, why: 'Pricing benchmarks, customers, competitors, licensing, tax and risks.' },
      { name: 'Agent team', url: `${REPO}/blob/main/docs/agent-team.md`, why: 'The agents that build and maintain this app.' },
      { name: 'App README', url: `${REPO}/blob/main/app/README.md`, why: 'How to run, test and deploy the app.' },
    ],
  },
  {
    title: 'Libraries and tools',
    links: [
      { name: 'React', url: 'https://react.dev/learn', why: 'The UI library the screens are built with.' },
      { name: 'Vite', url: 'https://vite.dev/guide/', why: 'Builds the app into static files.' },
      { name: 'Vitest', url: 'https://vitest.dev/guide/', why: 'Runs the pricing engine tests.' },
      { name: 'Netlify file-based configuration', url: 'https://docs.netlify.com/configure-builds/file-based-configuration/', why: 'How netlify.toml tells Netlify to build the app.' },
    ],
  },
  {
    title: 'Browser features used',
    links: [
      { name: 'localStorage', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage', why: 'Where quotes are saved.' },
      { name: 'window.print()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/print', why: 'Prints the proposal or saves it as a PDF.' },
      { name: 'CSS for print (@media print)', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media#print', why: 'Hides the buttons and formats the page for paper.' },
      { name: 'Clipboard API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText', why: 'Copies the client link.' },
    ],
  },
  {
    title: 'Building the agent team (next step)',
    links: [
      { name: 'Claude Code subagents', url: 'https://code.claude.com/docs/en/sub-agents', why: 'How the project agents will be defined.' },
      { name: 'Claude Code skills', url: 'https://code.claude.com/docs/en/skills', why: 'How shared agent skills will be defined.' },
    ],
  },
];

export default function Resources() {
  return (
    <div className="narrow">
      <h1>Resources</h1>
      <p className="muted">Every link this project relies on.</p>
      {GROUPS.map((g) => (
        <section key={g.title} className="card">
          <h2>{g.title}</h2>
          <ul className="links">
            {g.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noreferrer">{l.name}</a>
                <span className="muted"> · {l.why}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
