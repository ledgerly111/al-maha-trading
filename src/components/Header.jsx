export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <img className="header-logo" src="/logo.svg" alt="Al Maha Trading LLC logo" />
          <div className="header-title">
            <span className="header-name">AL MAHA TRADING LLC</span>
            <span className="header-tagline">Fujairah, UAE</span>
          </div>
        </div>
        <div className="header-accent" aria-hidden="true" />
      </div>
    </header>
  );
}
