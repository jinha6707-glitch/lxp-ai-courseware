import React from 'react';
import { Link } from 'react-router-dom';
import * as homeStyles from './HomePage.css';

export function HomePage() {
  return (
    <main className={homeStyles.container}>
      <div className={homeStyles.content}>
        <h1 className={homeStyles.title}>Lxp Ai Courseware</h1>
        <nav className={homeStyles.nav}>
          <Link to="/typo" className={homeStyles.link}>
            Typography System
          </Link>
          <Link to="/colors" className={homeStyles.link}>
            Color System
          </Link>
          <Link to="/shadows" className={homeStyles.link}>
            Shadow System
          </Link>
          <Link to="/spaces" className={homeStyles.link}>
            Space System
          </Link>
          <Link to="/backgrounds" className={homeStyles.link}>
            Background System
          </Link>
          <Link to="/buttons" className={homeStyles.link}>
            Button Component
          </Link>
          <Link to="/text-input" className={homeStyles.link}>
            TextInput Component
          </Link>
          <Link to="/confirm-dialog" className={homeStyles.link}>
            ConfirmDialog Component
          </Link>
          <Link to="/selectbox" className={homeStyles.link}>
            Selectbox Component
          </Link>
          <Link to="/textarea" className={homeStyles.link}>
            Textarea Component
          </Link>
          <Link to="/accordion" className={homeStyles.link}>
            Accordion Component
          </Link>
          <Link to="/filebox" className={homeStyles.link}>
            Filebox Component
          </Link>
          <Link to="/tag-button" className={homeStyles.link}>
            TagButton Component
          </Link>
          <Link to="/tooltip" className={homeStyles.link}>
            Tooltip Component
          </Link>
          <Link to="/popover" className={homeStyles.link}>
            Popover Component
          </Link>
        </nav>
      </div>
    </main>
  );
}
