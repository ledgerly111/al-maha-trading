import { useActiveSection } from '../hooks/useActiveSection';

export default function PageNav({ pages }) {
  const sectionIds = pages.map((p) => `page-${p.page}`);
  const activeId = useActiveSection(sectionIds);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav className="page-nav" aria-label="PDF page navigation">
        <div className="page-nav-label">Pages</div>
        <div className="page-nav-track">
          {pages.map((page) => {
            const id = `page-${page.page}`;
            const isActive = activeId === id;
            return (
              <a
                href={`#${id}`}
                key={page.page}
                className={isActive ? 'is-active' : ''}
                onClick={(e) => handleClick(e, id)}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="nav-num">{String(page.page).padStart(2, '0')}</span>
                <span className="nav-indicator" aria-hidden="true" />
              </a>
            );
          })}
        </div>
        <div className="page-nav-progress" aria-hidden="true">
          <div
            className="page-nav-progress-bar"
            style={{
              height: `${(Math.max(0, pages.findIndex((p) => `page-${p.page}` === activeId)) / (pages.length - 1)) * 100}%`,
            }}
          />
        </div>
      </nav>
    </>
  );
}
