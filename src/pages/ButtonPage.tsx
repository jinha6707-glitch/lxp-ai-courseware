import React from 'react';
import {
  Button,
  ButtonVariant,
  ButtonSize,
} from '@/shared/components/common/Button';
import * as buttonPageStyles from './ButtonPage.css';

// Wrapper Icon Component (from wrapper.svg)
const WrapperIcon = ({ className }: { className?: string }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M5.36621 1.71484C6.01013 0.317757 7.99584 0.317638 8.63965 1.71484C8.80396 2.07141 9.2147 2.24142 9.58301 2.10547C11.0262 1.57287 12.4302 2.97767 11.8975 4.4209C11.7618 4.78903 11.9318 5.19996 12.2881 5.36426C13.6854 6.00809 13.6854 7.99386 12.2881 8.6377C11.9318 8.80212 11.7616 9.21288 11.8975 9.58105C12.4302 11.0243 11.0263 12.4283 9.58301 11.8955C9.21483 11.7596 8.80408 11.9298 8.63965 12.2861C7.99581 13.6834 6.01005 13.6834 5.36621 12.2861C5.20191 11.9298 4.79098 11.7599 4.42285 11.8955C2.97962 12.4282 1.57482 11.0243 2.10742 9.58105C2.24338 9.21274 2.07336 8.802 1.7168 8.6377C0.319591 7.99389 0.31971 6.00818 1.7168 5.36426C2.07328 5.2 2.24318 4.78914 2.10742 4.4209C1.57467 2.97762 2.97957 1.57271 4.42285 2.10547C4.79109 2.24122 5.20195 2.07132 5.36621 1.71484ZM7.68555 2.1543C7.41677 1.57128 6.58802 1.57119 6.31934 2.1543C5.92564 3.00863 4.94108 3.41657 4.05859 3.09082C3.45636 2.86867 2.87063 3.4544 3.09277 4.05664C3.41852 4.93913 3.01059 5.92369 2.15625 6.31738C1.57314 6.58607 1.57323 7.41482 2.15625 7.68359C3.01054 8.07724 3.41837 9.06189 3.09277 9.94434C2.87043 10.5467 3.45624 11.1325 4.05859 10.9102C4.94095 10.5845 5.92552 10.9926 6.31934 11.8467C6.58804 12.4298 7.41684 12.4298 7.68555 11.8467C8.07925 10.9926 9.06397 10.5847 9.94629 10.9102C10.5486 11.1325 11.1345 10.5467 10.9121 9.94434C10.5867 9.06202 10.9946 8.07729 11.8486 7.68359C12.4318 7.41489 12.4318 6.58609 11.8486 6.31738C10.9946 5.92357 10.5864 4.93899 10.9121 4.05664C11.1344 3.45429 10.5486 2.86848 9.94629 3.09082C9.06385 3.41642 8.07919 3.00859 7.68555 2.1543ZM7.00195 4.72559C8.25831 4.72559 9.2772 5.74367 9.27734 7C9.27734 8.25645 8.2584 9.27539 7.00195 9.27539C5.74562 9.27525 4.72754 8.25636 4.72754 7C4.72768 5.74376 5.74571 4.72573 7.00195 4.72559ZM7.00195 5.77539C6.32561 5.77553 5.77748 6.32366 5.77734 7C5.77734 7.67646 6.32552 8.22545 7.00195 8.22559C7.6785 8.22559 8.22754 7.67655 8.22754 7C8.2274 6.32357 7.67842 5.77539 7.00195 5.77539Z"
      fill="currentColor"
    />
  </svg>
);

export function ButtonPage() {
  const variants: ButtonVariant[] = [
    'coursemosPrimary',
    'coursemosQuinarySubtle',
    'hierarchySecondary',
    'neutralWhite',
    'negaPrimary',
    'hierarchyQuinary',
  ];
  const sizes: ButtonSize[] = ['small', 'medium', 'large'];

  return (
    <main className={buttonPageStyles.container}>
      {/* Header Section */}
      <div className={buttonPageStyles.header}>
        <div className={buttonPageStyles.headerContent}>
          <div className={buttonPageStyles.headerTitle}>
            <h1 className={buttonPageStyles.title}>Button</h1>
          </div>
          <p className={buttonPageStyles.description}>
            Reusable button component with multiple variants, sizes, and states
            for consistent user interactions across the application.
          </p>
        </div>
        <div className={buttonPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={buttonPageStyles.mainContent}>
        {/* Variants Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Variants</h2>
          <p className={buttonPageStyles.descriptionText}>
            Different button styles for various use cases.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            {variants.map((variant) => (
              <div key={variant} className={buttonPageStyles.buttonItem}>
                <div className={buttonPageStyles.buttonLabel}>{variant}</div>
                <Button variant={variant}>{variant}</Button>
              </div>
            ))}
          </div>
        </section>

        {/* Sizes Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Sizes</h2>
          <p className={buttonPageStyles.descriptionText}>
            Three size options for different contexts.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            {sizes.map((size) => (
              <div key={size} className={buttonPageStyles.buttonItem}>
                <div className={buttonPageStyles.buttonLabel}>{size}</div>
                <Button variant="coursemosPrimary" size={size}>
                  {size} button
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Variants × Sizes Grid */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Variants × Sizes</h2>
          <p className={buttonPageStyles.descriptionText}>
            All combinations of variants and sizes.
          </p>
          <div className={buttonPageStyles.variantSizeGrid}>
            {variants.map((variant) => (
              <div key={variant} className={buttonPageStyles.variantColumn}>
                <div className={buttonPageStyles.variantLabel}>{variant}</div>
                <div className={buttonPageStyles.sizeColumn}>
                  {sizes.map((size) => (
                    <Button key={size} variant={variant} size={size}>
                      {variant}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* States Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>States</h2>
          <p className={buttonPageStyles.descriptionText}>
            Different button states and interactions.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Default</div>
              <Button variant="coursemosPrimary">Default</Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Hover</div>
              <Button variant="coursemosPrimary">Hover (try hovering)</Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Active</div>
              <Button variant="coursemosPrimary">Active (try clicking)</Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Disabled</div>
              <Button variant="coursemosPrimary" disabled>
                Disabled
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Loading</div>
              <Button variant="coursemosPrimary" loading>
                Loading
              </Button>
            </div>
          </div>
        </section>

        {/* Icons Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>With Icons</h2>
          <p className={buttonPageStyles.descriptionText}>
            Buttons with left or right icons for enhanced visual communication.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Left Icon</div>
              <Button variant="coursemosPrimary" leftIcon={<WrapperIcon />}>
                Primary
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Right Icon</div>
              <Button variant="coursemosPrimary" rightIcon={<WrapperIcon />}>
                Primary
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Both Icons</div>
              <Button
                variant="coursemosPrimary"
                leftIcon={<WrapperIcon />}
                rightIcon={<WrapperIcon />}
              >
                Primary
              </Button>
            </div>
          </div>

          {/* Icons × Variants */}
          <div className={buttonPageStyles.iconVariantsGrid}>
            <div className={buttonPageStyles.iconVariantsColumn}>
              <div className={buttonPageStyles.variantLabel}>Left Icon</div>
              <div className={buttonPageStyles.iconVariantsList}>
                <Button variant="coursemosPrimary" leftIcon={<WrapperIcon />}>
                  Coursemos Primary
                </Button>
                <Button
                  variant="coursemosQuinarySubtle"
                  leftIcon={<WrapperIcon />}
                >
                  Coursemos Quinary Subtle
                </Button>
                <Button variant="hierarchySecondary" leftIcon={<WrapperIcon />}>
                  Hierarchy Secondary
                </Button>
                <Button variant="neutralWhite" leftIcon={<WrapperIcon />}>
                  Neutral White
                </Button>
                <Button variant="negaPrimary" leftIcon={<WrapperIcon />}>
                  Nega Primary
                </Button>
                <Button variant="hierarchyQuinary" leftIcon={<WrapperIcon />}>
                  Hierarchy Quinary
                </Button>
              </div>
            </div>
            <div className={buttonPageStyles.iconVariantsColumn}>
              <div className={buttonPageStyles.variantLabel}>Right Icon</div>
              <div className={buttonPageStyles.iconVariantsList}>
                <Button variant="coursemosPrimary" rightIcon={<WrapperIcon />}>
                  Coursemos Primary
                </Button>
                <Button
                  variant="coursemosQuinarySubtle"
                  rightIcon={<WrapperIcon />}
                >
                  Coursemos Quinary Subtle
                </Button>
                <Button
                  variant="hierarchySecondary"
                  rightIcon={<WrapperIcon />}
                >
                  Hierarchy Secondary
                </Button>
                <Button variant="neutralWhite" rightIcon={<WrapperIcon />}>
                  Neutral White
                </Button>
                <Button variant="negaPrimary" rightIcon={<WrapperIcon />}>
                  Nega Primary
                </Button>
                <Button variant="hierarchyQuinary" rightIcon={<WrapperIcon />}>
                  Hierarchy Quinary
                </Button>
              </div>
            </div>
          </div>

          {/* Icons × Sizes */}
          <div className={buttonPageStyles.iconSizesGrid}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Small</div>
              <Button
                variant="coursemosPrimary"
                size="small"
                leftIcon={<WrapperIcon />}
              >
                Small
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Medium</div>
              <Button
                variant="coursemosPrimary"
                size="medium"
                leftIcon={<WrapperIcon />}
              >
                Medium
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Large</div>
              <Button
                variant="coursemosPrimary"
                size="large"
                leftIcon={<WrapperIcon />}
              >
                Large
              </Button>
            </div>
          </div>
        </section>

        {/* Text Color Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Text Colors</h2>
          <p className={buttonPageStyles.descriptionText}>
            Custom text colors using textColor prop.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                text-neutral-white-solid
              </div>
              <Button
                variant="coursemosPrimary"
                textColor="text-neutral-white-solid"
              >
                White Solid
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                text-coursmos-primary
              </div>
              <Button
                variant="coursemosQuinarySubtle"
                textColor="text-coursmos-primary"
              >
                Coursemos Primary
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                text-hierarchy-secondary
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-secondary"
              >
                Hierarchy Secondary
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                text-hierarchy-quaternary
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-hierarchy-quaternary"
              >
                Hierarchy Quaternary
              </Button>
            </div>
          </div>
        </section>

        {/* Border Color Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Border Colors</h2>
          <p className={buttonPageStyles.descriptionText}>
            Custom border colors using borderColor prop.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                border-coursmos-primary
              </div>
              <Button
                variant="hierarchySecondary"
                borderColor="border-coursmos-primary"
              >
                Coursemos Primary
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                border-coursmos-quaternary
              </div>
              <Button
                variant="hierarchySecondary"
                borderColor="border-coursmos-quaternary"
              >
                Coursemos Quaternary
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                border-hierarchy-quaternary
              </div>
              <Button
                variant="hierarchySecondary"
                borderColor="border-hierarchy-quaternary"
              >
                Hierarchy Quaternary
              </Button>
            </div>
          </div>
        </section>

        {/* Text Color × Variants */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Text Colors × Variants</h2>
          <p className={buttonPageStyles.descriptionText}>
            Different text colors applied to various button variants.
          </p>
          <div className={buttonPageStyles.variantSizeGrid}>
            {variants.map((variant) => (
              <div key={variant} className={buttonPageStyles.variantColumn}>
                <div className={buttonPageStyles.variantLabel}>{variant}</div>
                <div className={buttonPageStyles.sizeColumn}>
                  <Button
                    variant={variant}
                    textColor="text-neutral-white-solid"
                  >
                    White Solid
                  </Button>
                  <Button variant={variant} textColor="text-coursmos-primary">
                    Coursemos Primary
                  </Button>
                  <Button
                    variant={variant}
                    textColor="text-hierarchy-secondary"
                  >
                    Hierarchy Secondary
                  </Button>
                  <Button
                    variant={variant}
                    textColor="text-hierarchy-quaternary"
                  >
                    Hierarchy Quaternary
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Border Color × Variants */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>
            Border Colors × Variants
          </h2>
          <p className={buttonPageStyles.descriptionText}>
            Different border colors applied to various button variants.
          </p>
          <div className={buttonPageStyles.variantSizeGrid}>
            {variants.map((variant) => (
              <div key={variant} className={buttonPageStyles.variantColumn}>
                <div className={buttonPageStyles.variantLabel}>{variant}</div>
                <div className={buttonPageStyles.sizeColumn}>
                  <Button
                    variant={variant}
                    borderColor="border-coursmos-primary"
                  >
                    Coursemos Primary
                  </Button>
                  <Button
                    variant={variant}
                    borderColor="border-coursmos-quaternary"
                  >
                    Coursemos Quaternary
                  </Button>
                  <Button
                    variant={variant}
                    borderColor="border-hierarchy-quaternary"
                  >
                    Hierarchy Quaternary
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Combined Text & Border Colors */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>
            Combined Text & Border Colors
          </h2>
          <p className={buttonPageStyles.descriptionText}>
            Buttons with both custom text and border colors.
          </p>
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>Text + Border</div>
              <Button
                variant="hierarchySecondary"
                textColor="text-coursmos-primary"
                borderColor="border-coursmos-primary"
              >
                Combined Colors
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text + Border 2
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-secondary"
                borderColor="border-coursmos-quaternary"
              >
                Combined Colors 2
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text + Border 3
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-hierarchy-quaternary"
                borderColor="border-hierarchy-quaternary"
              >
                Combined Colors 3
              </Button>
            </div>
          </div>
        </section>

        {/* Full Width Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Full Width</h2>
          <p className={buttonPageStyles.descriptionText}>
            Buttons that span the full width of their container.
          </p>
          <div className={buttonPageStyles.fullWidthContainer}>
            <Button variant="coursemosPrimary" fullWidth>
              Full Width Coursemos Primary
            </Button>
            <Button variant="hierarchySecondary" fullWidth>
              Full Width Hierarchy Secondary
            </Button>
            <Button variant="neutralWhite" fullWidth>
              Full Width Neutral White
            </Button>
          </div>
        </section>

        {/* Usage Examples Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>Usage Examples</h2>
          <p className={buttonPageStyles.descriptionText}>
            Common button usage patterns.
          </p>
          <div className={buttonPageStyles.exampleGroup}>
            <div className={buttonPageStyles.exampleItem}>
              <h3 className={buttonPageStyles.exampleTitle}>Action Buttons</h3>
              <div className={buttonPageStyles.exampleButtons}>
                <Button variant="coursemosPrimary" size="large">
                  Save Changes
                </Button>
                <Button variant="hierarchySecondary" size="large">
                  Cancel
                </Button>
              </div>
            </div>

            <div className={buttonPageStyles.exampleItem}>
              <h3 className={buttonPageStyles.exampleTitle}>
                Destructive Actions
              </h3>
              <div className={buttonPageStyles.exampleButtons}>
                <Button variant="negaPrimary" size="medium">
                  Delete Account
                </Button>
                <Button variant="hierarchySecondary" size="medium">
                  Cancel
                </Button>
              </div>
            </div>

            <div className={buttonPageStyles.exampleItem}>
              <h3 className={buttonPageStyles.exampleTitle}>Compact Actions</h3>
              <div className={buttonPageStyles.exampleButtons}>
                <Button variant="coursemosQuinarySubtle" size="small">
                  Edit
                </Button>
                <Button variant="coursemosQuinarySubtle" size="small">
                  Delete
                </Button>
                <Button variant="neutralWhite" size="small">
                  More
                </Button>
              </div>
            </div>

            <div className={buttonPageStyles.exampleItem}>
              <h3 className={buttonPageStyles.exampleTitle}>Form Submission</h3>
              <div className={buttonPageStyles.exampleButtons}>
                <Button variant="coursemosPrimary" type="submit" fullWidth>
                  Submit Form
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Figma Design Variations Section */}
        <section className={buttonPageStyles.section}>
          <h2 className={buttonPageStyles.subtitle}>
            Figma Design Variations (더보기 버튼)
          </h2>
          <p className={buttonPageStyles.descriptionText}>
            모든 Figma 디자인 스타일을 Button 컴포넌트로 구현한 예제들입니다.
          </p>

          {/* Row 1 */}
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-coursmos-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-hierarchy-secondary"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Outlined (Blue)
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-coursmos-primary"
                borderColor="border-coursmos-primary"
                backgroundColor="background-neutral-white"
                showBorder={true}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-hierarchy-secondary"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-coursmos-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
          </div>

          {/* Row 2 */}
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-hierarchy-secondary"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Outlined (Light Blue)
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-hierarchy-primary"
                borderColor="border-hierarchy-tertiary"
                backgroundColor="background-neutral-white"
                showBorder={true}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-hierarchy-secondary"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
          </div>

          {/* Row 3 */}
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-coursmos-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Light Blue)
              </div>
              <Button
                variant="coursemosQuinarySubtle"
                textColor="text-coursmos-primary"
                backgroundColor="background-coursemos-quinary-subtle"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Outlined (Blue)
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-coursmos-primary"
                borderColor="border-coursmos-primary"
                backgroundColor="background-neutral-white"
                showBorder={true}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Light Blue)
              </div>
              <Button
                variant="coursemosQuinarySubtle"
                textColor="text-coursmos-primary"
                backgroundColor="background-coursemos-quinary-subtle"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-coursmos-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
          </div>

          {/* Row 4 */}
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray + Light Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-coursemos-quinary-subtle"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Outlined (Light Blue)
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-hierarchy-primary"
                borderColor="border-hierarchy-tertiary"
                backgroundColor="background-neutral-white"
                showBorder={true}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray + Light Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-coursemos-quinary-subtle"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
          </div>

          {/* Row 5 */}
          <div className={buttonPageStyles.buttonGroup}>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray + Light Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-coursemos-quinary-subtle"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Outlined (Light Blue)
              </div>
              <Button
                variant="neutralWhite"
                textColor="text-hierarchy-primary"
                borderColor="border-hierarchy-tertiary"
                backgroundColor="background-neutral-white"
                showBorder={true}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Light-filled (Gray + Light Blue)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="background-coursemos-quinary-subtle"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
            <div className={buttonPageStyles.buttonItem}>
              <div className={buttonPageStyles.buttonLabel}>
                Text-only (Gray)
              </div>
              <Button
                variant="hierarchySecondary"
                textColor="text-hierarchy-primary"
                backgroundColor="transparent"
                showBorder={false}
                size="xSmall"
                rightIcon={<WrapperIcon />}
              >
                더보기
              </Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
