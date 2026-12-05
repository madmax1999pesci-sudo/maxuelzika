import { useRoute } from './lib/router.js';
import { getQuote } from './lib/storage.js';
import { decodeQuote } from './lib/share.js';
import { BRAND } from './brand.js';
import Quotes from './pages/Quotes.jsx';
import QuoteForm from './pages/QuoteForm.jsx';
import Proposal from './pages/Proposal.jsx';
import Resources from './pages/Resources.jsx';

function Page({ parts }) {
  const [page, arg] = parts;
  switch (page) {
    case undefined:
      return <Quotes />;
    case 'new':
      return <QuoteForm key="new" />;
    case 'edit':
      return <QuoteForm key={arg} id={arg} />;
    case 'proposal':
      return <Proposal key={arg} quote={getQuote(arg)} />;
    case 'p':
      return <Proposal key={arg} quote={decodeQuote(arg || '')} shared />;
    case 'resources':
      return <Resources />;
    default:
      return <div className="card"><h2>Page not found</h2><a href="#/">Go to quotes</a></div>;
  }
}

export default function App() {
  const parts = useRoute();
  const shared = parts[0] === 'p';
  return (
    <>
      <header className="top no-print">
        <a className="brand" href={shared ? undefined : '#/'}>
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#1f4d3a" /><path d="M9 22c3-9 8-13 14-14-4 3-7 8-8 14z" fill="#f2b880" /></svg>
          {BRAND.name}
        </a>
        {!shared && (
          <nav>
            <a href="#/" className={!parts[0] ? 'on' : ''}>Quotes</a>
            <a href="#/new" className={parts[0] === 'new' ? 'on' : ''}>New quote</a>
            <a href="#/resources" className={parts[0] === 'resources' ? 'on' : ''}>Resources</a>
          </nav>
        )}
      </header>
      <main>
        <Page parts={parts} />
      </main>
      <footer className="no-print">
        {BRAND.name} quote generator · <a href="#/resources">Resources</a>
      </footer>
    </>
  );
}
