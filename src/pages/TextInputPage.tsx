import React, { useState } from 'react';
import { TextInput } from '@/shared/components/common/TextInput';
import * as textInputPageStyles from './TextInputPage.css';

export function TextInputPage() {
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [value3, setValue3] = useState('');
  const [value4, setValue4] = useState('');
  const [value5, setValue5] = useState('');
  const [value6, setValue6] = useState('');
  const [value7, setValue7] = useState('');
  const [value8, setValue8] = useState('');
  const [value9, setValue9] = useState('');
  const [value10, setValue10] = useState('');

  return (
    <main className={textInputPageStyles.container}>
      {/* Header Section */}
      <div className={textInputPageStyles.header}>
        <div className={textInputPageStyles.headerContent}>
          <div className={textInputPageStyles.headerTitle}>
            <h1 className={textInputPageStyles.title}>TextInput</h1>
          </div>
          <p className={textInputPageStyles.description}>
            Reusable text input component with validation, error states, and
            various customization options for consistent form inputs across the
            application.
          </p>
        </div>
        <div className={textInputPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={textInputPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={textInputPageStyles.section}>
          <h2 className={textInputPageStyles.subtitle}>Basic Usage</h2>
          <p className={textInputPageStyles.descriptionText}>
            Basic text input with default styling.
          </p>
          <div className={textInputPageStyles.inputGroup}>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Default</div>
              <TextInput placeholder="Enter text..." />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>With Value</div>
              <TextInput
                value={value1}
                onChange={setValue1}
                placeholder="Type something..."
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>
                With Default Value
              </div>
              <TextInput defaultValue="Pre-filled value" />
            </div>
          </div>
        </section>

        {/* States Section */}
        <section className={textInputPageStyles.section}>
          <h2 className={textInputPageStyles.subtitle}>States</h2>
          <p className={textInputPageStyles.descriptionText}>
            Different input states and interactions.
          </p>
          <div className={textInputPageStyles.inputGroup}>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Default</div>
              <TextInput placeholder="Default input" />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Focused</div>
              <TextInput placeholder="Click to focus" />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Disabled</div>
              <TextInput
                placeholder="Disabled input"
                disabled
                value="Disabled"
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Read Only</div>
              <TextInput
                placeholder="Read only input"
                readOnly
                value="Read only value"
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Required</div>
              <TextInput placeholder="Required field" required />
            </div>
          </div>
        </section>

        {/* Placeholder Section */}
        <section className={textInputPageStyles.section}>
          <h2 className={textInputPageStyles.subtitle}>Placeholders</h2>
          <p className={textInputPageStyles.descriptionText}>
            Various placeholder examples.
          </p>
          <div className={textInputPageStyles.inputGroup}>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Short</div>
              <TextInput placeholder="Name" />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Medium</div>
              <TextInput placeholder="Enter your email address" />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Long</div>
              <TextInput placeholder="Please enter your full name as it appears on your identification document" />
            </div>
          </div>
        </section>

        {/* Error States Section */}
        <section className={textInputPageStyles.section}>
          <h2 className={textInputPageStyles.subtitle}>Error States</h2>
          <p className={textInputPageStyles.descriptionText}>
            Input validation and error handling.
          </p>
          <div className={textInputPageStyles.inputGroup}>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Empty Error</div>
              <TextInput
                value={value2}
                onChange={setValue2}
                placeholder="Leave empty to see error"
                validateEmpty={(val) => val.trim() === ''}
                errorMessage="This field is required"
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Max Length</div>
              <TextInput
                value={value3}
                onChange={setValue3}
                placeholder="Type more than 10 characters"
                maxLength={10}
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>
                Validation Error
              </div>
              <TextInput
                value={value4}
                onChange={setValue4}
                placeholder="External validation error"
                hasValidationError={true}
              />
            </div>
          </div>
        </section>

        {/* Correct State Section */}
        <section className={textInputPageStyles.section}>
          <h2 className={textInputPageStyles.subtitle}>Correct State</h2>
          <p className={textInputPageStyles.descriptionText}>
            Input with correct validation state.
          </p>
          <div className={textInputPageStyles.inputGroup}>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Correct</div>
              <TextInput
                value={value5}
                onChange={setValue5}
                placeholder="Correct answer"
                isCorrect={true}
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>
                Correct with Value
              </div>
              <TextInput value="Correct answer" isCorrect={true} readOnly />
            </div>
          </div>
        </section>

        {/* Max Length Section */}
        <section className={textInputPageStyles.section}>
          <h2 className={textInputPageStyles.subtitle}>Max Length</h2>
          <p className={textInputPageStyles.descriptionText}>
            Input with character limit.
          </p>
          <div className={textInputPageStyles.inputGroup}>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Max 10 chars</div>
              <TextInput
                value={value8}
                onChange={setValue8}
                placeholder="Max 10 characters"
                maxLength={10}
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Max 20 chars</div>
              <TextInput
                value={value9}
                onChange={setValue9}
                placeholder="Max 20 characters"
                maxLength={20}
              />
            </div>
            <div className={textInputPageStyles.inputItem}>
              <div className={textInputPageStyles.inputLabel}>Max 50 chars</div>
              <TextInput
                value={value10}
                onChange={setValue10}
                placeholder="Max 50 characters"
                maxLength={50}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
