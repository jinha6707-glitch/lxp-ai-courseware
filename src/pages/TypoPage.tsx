import React from 'react';
import { typo } from '@/shared/styles/typo.css';
import * as typoStyles from './TypoPage.css';

export function TypoPage() {
  return (
    <main className={typoStyles.container}>
      <div className={typoStyles.content}>
        <h1 className={typo['heading-lg']}>Typography System</h1>

        <section className={typoStyles.section}>
          <h2 className={typo['heading-md']}>Heading Styles</h2>
          <p className={typo['heading-lg']}>Heading Large (40px)</p>
          <p className={typo['heading-md']}>Heading Medium (32px)</p>
          <p className={typo['heading-sm']}>Heading Small (28px)</p>
          <p className={typo['heading-2xsm']}>Heading 2X Small (20px)</p>
        </section>

        <section className={typoStyles.section}>
          <h2 className={typo['heading-md']}>Label Styles</h2>
          <p className={typo['label-xlg']}>Label Extra Large (18px, 700)</p>
          <p className={typo['label-lg-700']}>Label Large 700 (16px, 700)</p>
          <p className={typo['label-lg-600']}>Label Large 600 (16px, 600)</p>
          <p className={typo['label-lg-500']}>Label Large 500 (16px, 500)</p>
          <p className={typo['label-lg-400']}>Label Large 400 (16px, 400)</p>
          <p className={typo['label-md-700']}>Label Medium 700 (15px, 700)</p>
          <p className={typo['label-md-600']}>Label Medium 600 (15px, 600)</p>
          <p className={typo['label-md-500']}>Label Medium 500 (15px, 500)</p>
          <p className={typo['label-md-400']}>Label Medium 400 (15px, 400)</p>
          <p className={typo['label-sm-700']}>Label Small 700 (14px, 700)</p>
          <p className={typo['label-sm-600']}>Label Small 600 (14px, 600)</p>
          <p className={typo['label-sm-500']}>Label Small 500 (14px, 500)</p>
          <p className={typo['label-sm-400']}>Label Small 400 (14px, 400)</p>
          <p className={typo['label-xsm-700']}>Label XSmall 700 (13px, 700)</p>
          <p className={typo['label-xsm-600']}>Label XSmall 600 (13px, 600)</p>
          <p className={typo['label-xsm-500']}>Label XSmall 500 (13px, 500)</p>
          <p className={typo['label-xsm-400']}>Label XSmall 400 (13px, 400)</p>
        </section>

        <section className={typoStyles.section}>
          <h2 className={typo['heading-md']}>Caption Styles</h2>
          <p className={typo['cap-lg']}>Caption Large (12px, 700)</p>
          <p className={typo['cap-md']}>Caption Medium (11px, 600)</p>
          <p className={typo['cap-sm']}>Caption Small (10px, 600)</p>
        </section>
      </div>
    </main>
  );
}
