import React from 'react';
import {
  padding,
  margin,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
} from '@/shared/styles/space.css';
import * as spaceStyles from './SpacePage.css';

// Space 값 순서
const spaceOrder = [
  '2',
  '4',
  '6',
  '8',
  '10',
  '12',
  '16',
  '20',
  '24',
  '28',
  '32',
  '40',
  '80',
];

export function SpacePage() {
  return (
    <main className={spaceStyles.container}>
      {/* Header Section */}
      <div className={spaceStyles.header}>
        <div className={spaceStyles.headerContent}>
          <div className={spaceStyles.headerTitle}>
            <h1 className={spaceStyles.title}>Space</h1>
          </div>
          <p className={spaceStyles.description}>
            They allow users to select one or more items from a set and can be
            used to turn an option on or off.
          </p>
        </div>
        <div className={spaceStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={spaceStyles.mainContent}>
        {/* Padding Section */}
        <section className={spaceStyles.section}>
          <h2 className={spaceStyles.subtitle}>Padding</h2>
          <div className={spaceStyles.spaceGrid}>
            {spaceOrder.map((value) => (
              <div key={`p-${value}`} className={spaceStyles.spaceItem}>
                <div className={spaceStyles.spaceLabel}>p-{value}</div>
                <div className={spaceStyles.spaceDemoContainer}>
                  <div
                    className={`${spaceStyles.spaceDemoBox} ${
                      padding[`p-${value}`]
                    }`}
                  >
                    <div className={spaceStyles.spaceInnerBox} />
                  </div>
                </div>
                <div className={spaceStyles.spaceValue}>{value}px</div>
              </div>
            ))}
          </div>
        </section>

        {/* Margin Section */}
        <section className={spaceStyles.section}>
          <h2 className={spaceStyles.subtitle}>Margin</h2>
          <div className={spaceStyles.spaceGrid}>
            {spaceOrder.map((value) => (
              <div key={`m-${value}`} className={spaceStyles.spaceItem}>
                <div className={spaceStyles.spaceLabel}>m-{value}</div>
                <div className={spaceStyles.spaceDemoContainer}>
                  <div
                    className={`${spaceStyles.spaceDemoBoxWithMargin} ${
                      margin[`m-${value}`]
                    }`}
                  >
                    <div className={spaceStyles.spaceInnerBox} />
                  </div>
                </div>
                <div className={spaceStyles.spaceValue}>{value}px</div>
              </div>
            ))}
          </div>
        </section>

        {/* Padding Directional Section */}
        <section className={spaceStyles.section}>
          <h2 className={spaceStyles.subtitle}>Padding (Directional)</h2>
          <div className={spaceStyles.directionalGrid}>
            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Padding Top</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`pt-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>pt-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBox} ${
                          paddingTop[`pt-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Padding Right</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`pr-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>pr-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBox} ${
                          paddingRight[`pr-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Padding Bottom</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`pb-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>pb-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBox} ${
                          paddingBottom[`pb-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Padding Left</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`pl-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>pl-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBox} ${
                          paddingLeft[`pl-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Margin Directional Section */}
        <section className={spaceStyles.section}>
          <h2 className={spaceStyles.subtitle}>Margin (Directional)</h2>
          <div className={spaceStyles.directionalGrid}>
            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Margin Top</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`mt-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>mt-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBoxWithMargin} ${
                          marginTop[`mt-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Margin Right</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`mr-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>mr-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBoxWithMargin} ${
                          marginRight[`mr-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Margin Bottom</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`mb-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>mb-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBoxWithMargin} ${
                          marginBottom[`mb-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={spaceStyles.directionalGroup}>
              <h3 className={spaceStyles.directionalTitle}>Margin Left</h3>
              <div className={spaceStyles.spaceGrid}>
                {spaceOrder.slice(0, 6).map((value) => (
                  <div key={`ml-${value}`} className={spaceStyles.spaceItem}>
                    <div className={spaceStyles.spaceLabel}>ml-{value}</div>
                    <div className={spaceStyles.spaceDemoContainer}>
                      <div
                        className={`${spaceStyles.spaceDemoBoxWithMargin} ${
                          marginLeft[`ml-${value}`]
                        }`}
                      >
                        <div className={spaceStyles.spaceInnerBox} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
