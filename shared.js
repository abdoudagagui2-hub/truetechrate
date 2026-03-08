// ── TrueTechRate — Shared Nav, Footer & Theme Toggle ──

const CURRENT = window.location.pathname.split('/').pop() || 'index.html';

const NAV_LINKS = [
  { href: 'index.html',      label: 'Home' },
  { href: 'categories.html', label: 'Categories' },
  { href: 'deals.html',      label: '🔥 Deals' },
  { href: 'blog.html',       label: 'Blog' },
  { href: 'contact.html',    label: 'Contact' },
];

const SOCIALS = [
  { href: '#', icon: '📸', label: 'Instagram' },
  { href: '#', icon: '▶️', label: 'YouTube' },
  { href: '#', icon: '🎵', label: 'TikTok' },
  { href: '#', icon: '🐦', label: 'Twitter/X' },
  { href: '#', icon: '📌', label: 'Pinterest' },
  { href: '#', icon: '👥', label: 'Facebook' },
];

// ── THEME ──
function getTheme() {
  return localStorage.getItem('ttr-theme') || 'light';
}
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
function toggleTheme() {
  const current = getTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('ttr-theme', next);
  applyTheme(next);
}

// Apply theme immediately to avoid flash
applyTheme(getTheme());

// ── NAV ──
function renderNav() {
  const links = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="${CURRENT === l.href ? 'active' : ''}">${l.label}</a>`
  ).join('');
  const socials = SOCIALS.map(s =>
    `<a href="${s.href}" title="${s.label}">${s.icon}</a>`
  ).join('');
  const mobileLinks = NAV_LINKS.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join('');

  document.getElementById('nav-placeholder').innerHTML = `
    <nav>
      <a href="index.html" class="nav-logo">True<span>Tech</span>Rate</a>
      <div class="nav-center">${links}</div>
      <div class="nav-right">
        <div class="nav-social">${socials}</div>
        <button id="theme-toggle" class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme" title="Toggle light/dark mode">🌙</button>
        <a href="deals.html" class="nav-deals-btn">🔥 Hot Deals</a>
        <button class="nav-hamburger" onclick="toggleMenu()" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="mobile-menu" id="mobile-menu">
      ${mobileLinks}
      <button onclick="toggleTheme()" style="background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:0.6rem 0.8rem;font-size:0.82rem;cursor:pointer;color:var(--text-mid);font-family:var(--font-ui);text-align:left;transition:color 0.2s;">
        Toggle Light / Dark Mode
      </button>
    </div>
  `;
  // Re-apply correct icon after rendering
  applyTheme(getTheme());
}

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ── FOOTER ──
function renderFooter() {
  const footerSocials = SOCIALS.map(s =>
    `<a href="${s.href}" title="${s.label}">${s.icon}</a>`
  ).join('');

  document.getElementById('footer-placeholder').innerHTML = `
    <footer>
      <div class="section-sm">
        <div class="disclosure-bar">
          <p><strong>Affiliate Disclosure:</strong> TrueTechRate participates in the Amazon Associates Programme and other affiliate programmes. When you click a link and make a purchase, we may earn a small commission at no additional cost to you. This funds independent product testing and keeps all content free.</p>
        </div>
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="nav-logo" style="font-size:1.3rem;">True<span>Tech</span>Rate</a>
            <p>Honest, independent tech reviews helping you make smarter buying decisions.</p>
            <div class="footer-social">${footerSocials}</div>
          </div>
          <div>
            <h4>Navigate</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="categories.html">Categories</a></li>
              <li><a href="deals.html">Hot Deals</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Categories</h4>
            <ul>
              <li><a href="categories.html#laptops">Laptops</a></li>
              <li><a href="categories.html#smartphones">Smartphones</a></li>
              <li><a href="categories.html#audio">Headphones</a></li>
              <li><a href="categories.html#wearables">Wearables</a></li>
              <li><a href="categories.html#gaming">Gaming</a></li>
            </ul>
          </div>
          <div>
            <h4>Info</h4>
            <ul>
              <li><a href="contact.html">About Us</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Affiliate Disclosure</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2025 TrueTechRate. All rights reserved.</span>
          <span>Built for honest tech reviews · <a href="#">Affiliate Disclosure</a></span>
        </div>
      </div>
    </footer>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  applyTheme(getTheme());
});
