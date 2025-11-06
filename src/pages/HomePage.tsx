import React from 'react';
import { Link } from 'react-router-dom';
import * as homeStyles from './HomePage.css';

export function HomePage() {
  const designSystemLinks = [
    { path: '/typo', label: 'Typography System' },
    { path: '/colors', label: 'Color System' },
    { path: '/shadows', label: 'Shadow System' },
    { path: '/spaces', label: 'Space System' },
    { path: '/backgrounds', label: 'Background System' },
  ];

  const componentLinks = [
    { path: '/buttons', label: 'Button' },
    { path: '/text-input', label: 'TextInput' },
    { path: '/selectbox', label: 'Selectbox' },
    { path: '/textarea', label: 'Textarea' },
    { path: '/accordion', label: 'Accordion' },
    { path: '/filebox', label: 'Filebox' },
    { path: '/tag-button', label: 'TagButton' },
    { path: '/tooltip', label: 'Tooltip' },
    { path: '/popover', label: 'Popover' },
    { path: '/confirm-dialog', label: 'ConfirmDialog' },
  ];

  const mockTestLinks = [
    { path: '/additional-information', label: 'AdditionalInformation' },
    { path: '/request-section', label: 'RequestSection' },
  ];

  const errorLinks = [{ path: '/error-infobox', label: 'ErrorInfobox' }];

  return (
    <main className={homeStyles.container}>
      <div className={homeStyles.content}>
        <h1 className={homeStyles.title}>Lxp Ai Courseware</h1>

        {/* Design System Section */}
        <section className={homeStyles.section}>
          <h2 className={homeStyles.sectionTitle}>Design System</h2>
          <nav className={homeStyles.nav}>
            {designSystemLinks.map((link) => (
              <Link key={link.path} to={link.path} className={homeStyles.link}>
                {link.label}
              </Link>
            ))}
          </nav>
        </section>

        {/* Components Section */}
        <section className={homeStyles.section}>
          <h2 className={homeStyles.sectionTitle}>Components</h2>
          <nav className={homeStyles.nav}>
            {componentLinks.map((link) => (
              <Link key={link.path} to={link.path} className={homeStyles.link}>
                {link.label}
              </Link>
            ))}
          </nav>
        </section>

        {/* MockTest Section */}
        <section className={homeStyles.section}>
          <h2 className={homeStyles.sectionTitle}>MockTest</h2>
          <nav className={homeStyles.nav}>
            {mockTestLinks.map((link) => (
              <Link key={link.path} to={link.path} className={homeStyles.link}>
                {link.label}
              </Link>
            ))}
          </nav>
        </section>

        {/* Error Section */}
        <section className={homeStyles.section}>
          <h2 className={homeStyles.sectionTitle}>Error</h2>
          <nav className={homeStyles.nav}>
            {errorLinks.map((link) => (
              <Link key={link.path} to={link.path} className={homeStyles.link}>
                {link.label}
              </Link>
            ))}
          </nav>
        </section>
      </div>
    </main>
  );
}
