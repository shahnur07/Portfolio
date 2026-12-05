import { navItems, profileData, socialLinks } from '../data/portfolioData.js';
import { SocialIcon } from './Icons.jsx';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" className="brand">
            <img
              src={profileData.logoImage}
              alt={`${profileData.brandName} logo`}
              className="brand__logo"
            />
            <span className="brand__name">
              {profileData.brandName}
              <span className="brand__dot">.</span>
            </span>
          </a>
          <p className="footer__copy">
            &copy; {year} {profileData.fullName}. Crafted with React in {profileData.location}.
          </p>
        </div>

        <ul className="footer__nav" aria-label="Footer Navigation">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="footer__socials">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              className={`social-pill social-pill--sm social-pill--${social.id}`}
              aria-label={social.name}
            >
              <SocialIcon id={social.id} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}