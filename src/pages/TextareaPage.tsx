import React, { useState } from 'react';
import { Textarea } from '@/shared/components/common/Textarea';
import * as textareaPageStyles from './TextareaPage.css';

export function TextareaPage() {
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [value3, setValue3] = useState('');
  const [value4, setValue4] = useState('');
  const [value5, setValue5] = useState('');
  const [value6, setValue6] = useState('');
  const [value7, setValue7] = useState('');
  const [value8, setValue8] = useState('');
  const [value9, setValue9] = useState('');

  return (
    <main className={textareaPageStyles.container}>
      {/* Header Section */}
      <div className={textareaPageStyles.header}>
        <div className={textareaPageStyles.headerContent}>
          <div className={textareaPageStyles.headerTitle}>
            <h1 className={textareaPageStyles.title}>Textarea</h1>
          </div>
          <p className={textareaPageStyles.description}>
            Reusable textarea component with auto-resize, validation, error
            states, and various customization options for consistent form inputs
            across the application.
          </p>
        </div>
        <div className={textareaPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={textareaPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Basic Usage</h2>
          <p className={textareaPageStyles.descriptionText}>
            Basic textarea with default styling.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Default</div>
              <Textarea placeholder="Enter text..." />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>With Value</div>
              <Textarea
                value={value1}
                onChange={setValue1}
                placeholder="Type something..."
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                With Default Value
              </div>
              <Textarea defaultValue="Pre-filled value" />
            </div>
          </div>
        </section>

        {/* States Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>States</h2>
          <p className={textareaPageStyles.descriptionText}>
            Different textarea states and interactions.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Default</div>
              <Textarea placeholder="Default textarea" />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Focused</div>
              <Textarea placeholder="Click to focus" />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Disabled</div>
              <Textarea
                placeholder="Disabled textarea"
                disabled
                value="Disabled textarea value"
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Read Only</div>
              <Textarea
                placeholder="Read only textarea"
                readOnly
                value="Read only value"
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Required</div>
              <Textarea placeholder="Required field" required />
            </div>
          </div>
        </section>

        {/* Auto Resize Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Auto Resize</h2>
          <p className={textareaPageStyles.descriptionText}>
            Textarea with automatic height adjustment.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                Auto Resize Enabled
              </div>
              <Textarea
                value={value2}
                onChange={setValue2}
                placeholder="Type multiple lines to see auto resize..."
                autoResize={true}
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                Auto Resize Disabled
              </div>
              <Textarea
                value={value3}
                onChange={setValue3}
                placeholder="Fixed height textarea"
                autoResize={false}
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                With Custom Min Height
              </div>
              <Textarea
                value={value4}
                onChange={setValue4}
                placeholder="Custom min height"
                minHeight={80}
              />
            </div>
          </div>
        </section>

        {/* Placeholder Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Placeholders</h2>
          <p className={textareaPageStyles.descriptionText}>
            Various placeholder examples.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Short</div>
              <Textarea placeholder="Enter description" />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Medium</div>
              <Textarea placeholder="Please enter your feedback or comments here" />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Long</div>
              <Textarea placeholder="Please provide a detailed description of your experience, including any specific aspects you would like to highlight or areas that could be improved" />
            </div>
          </div>
        </section>

        {/* Error States Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Error States</h2>
          <p className={textareaPageStyles.descriptionText}>
            Textarea validation and error handling.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Empty Error</div>
              <Textarea
                value={value5}
                onChange={setValue5}
                placeholder="Leave empty to see error"
                validateEmpty={(val) => val.trim() === ''}
                errorMessage="This field is required"
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Max Length</div>
              <Textarea
                value={value6}
                onChange={setValue6}
                placeholder="Type more than 50 characters"
                maxLength={50}
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                Validation Error
              </div>
              <Textarea
                value={value7}
                onChange={setValue7}
                placeholder="External validation error"
                hasValidationError={true}
                errorMessage="Invalid input format"
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Error State</div>
              <Textarea
                value={value8}
                onChange={setValue8}
                placeholder="Error state textarea"
                error={true}
                errorMessage="This field has an error"
              />
            </div>
          </div>
        </section>

        {/* Correct State Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Correct State</h2>
          <p className={textareaPageStyles.descriptionText}>
            Textarea with correct validation state.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Correct</div>
              <Textarea
                value={value9}
                onChange={setValue9}
                placeholder="Correct answer"
                isCorrect={true}
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                Correct with Value
              </div>
              <Textarea
                value="This is the correct answer"
                isCorrect={true}
                readOnly
              />
            </div>
          </div>
        </section>

        {/* Max Length Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Max Length</h2>
          <p className={textareaPageStyles.descriptionText}>
            Textarea with character limit.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Max 100 chars</div>
              <Textarea placeholder="Max 100 characters" maxLength={100} />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Max 200 chars</div>
              <Textarea placeholder="Max 200 characters" maxLength={200} />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>Max 500 chars</div>
              <Textarea placeholder="Max 500 characters" maxLength={500} />
            </div>
          </div>
        </section>

        {/* Long Content Section */}
        <section className={textareaPageStyles.section}>
          <h2 className={textareaPageStyles.subtitle}>Long Content</h2>
          <p className={textareaPageStyles.descriptionText}>
            Textarea with long content to demonstrate scrolling behavior.
          </p>
          <div className={textareaPageStyles.inputGroup}>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                Long Content (Auto Resize)
              </div>
              <Textarea
                defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                autoResize={true}
              />
            </div>
            <div className={textareaPageStyles.inputItem}>
              <div className={textareaPageStyles.inputLabel}>
                Long Content (Fixed Height)
              </div>
              <Textarea
                defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                autoResize={false}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
