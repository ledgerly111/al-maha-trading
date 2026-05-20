import portfolioPages from './data/portfolioPages';
import Header from './components/Header';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="portfolio-shell">
      <Header />

      <main className="portfolio-pages">
        {portfolioPages.map((page) => {
          const pageText =
            page.page === 14
              ? `${page.text}\n\n${portfolioPages.find((item) => item.page === 15)?.text || ''}`
              : page.page === 15
                ? ''
                : page.text;

          return (
            <PortfolioSection
              key={page.page}
              page={{
                ...page,
                text: pageText,
                mergedOrgRoles: page.page === 14,
              }}
            />
          );
        })}
      </main>

      <ContactSection />

      <footer className="site-footer">
        <div className="footer-inner">
          <span className="footer-line" aria-hidden="true" />
          <p className="footer-text">AL MAHA TRADING LLC — Fujairah, United Arab Emirates</p>
        </div>
      </footer>
    </div>
  );
}
