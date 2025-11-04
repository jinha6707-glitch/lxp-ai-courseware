import React, { useState } from 'react';
import {
  Selectbox,
  SelectboxOption,
} from '@/shared/components/common/Selectbox';
import * as selectboxPageStyles from './SelectboxPage.css';

export function SelectboxPage() {
  const [selectedValue1, setSelectedValue1] = useState<string>('');
  const [selectedValue2, setSelectedValue2] = useState<string>('');
  const [selectedValue3, setSelectedValue3] = useState<string>('');
  const [selectedValue4, setSelectedValue4] = useState<string>('');

  const basicOptions: SelectboxOption[] = [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
  ];

  const longOptions: SelectboxOption[] = [
    { value: '1', label: '첫 번째 옵션' },
    { value: '2', label: '두 번째 옵션' },
    { value: '3', label: '세 번째 옵션' },
    { value: '4', label: '네 번째 옵션' },
    { value: '5', label: '다섯 번째 옵션' },
    { value: '6', label: '여섯 번째 옵션' },
    { value: '7', label: '일곱 번째 옵션' },
    { value: '8', label: '여덟 번째 옵션' },
    { value: '9', label: '아홉 번째 옵션' },
    { value: '10', label: '열 번째 옵션' },
  ];

  const disabledOptions: SelectboxOption[] = [
    { value: 'option1', label: '활성 옵션 1' },
    { value: 'option2', label: '비활성 옵션', disabled: true },
    { value: 'option3', label: '활성 옵션 2' },
    { value: 'option4', label: '비활성 옵션 2', disabled: true },
    { value: 'option5', label: '활성 옵션 3' },
  ];

  return (
    <main className={selectboxPageStyles.container}>
      {/* Header Section */}
      <div className={selectboxPageStyles.header}>
        <div className={selectboxPageStyles.headerContent}>
          <div className={selectboxPageStyles.headerTitle}>
            <h1 className={selectboxPageStyles.title}>Selectbox</h1>
          </div>
          <p className={selectboxPageStyles.description}>
            Reusable selectbox component with multiple options, states, and
            customization options for consistent dropdown selections across the
            application.
          </p>
        </div>
        <div className={selectboxPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={selectboxPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>Basic Usage</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Basic selectbox with default styling and placeholder.
          </p>
          <div className={selectboxPageStyles.selectGroup}>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>Default</div>
              <Selectbox
                options={basicOptions}
                placeholder="선택해주세요"
                showPlaceholder={true}
              />
            </div>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>With Value</div>
              <Selectbox
                options={basicOptions}
                value={selectedValue1}
                onValueChange={setSelectedValue1}
                placeholder="선택해주세요"
              />
            </div>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>
                With Default Value
              </div>
              <Selectbox
                options={basicOptions}
                defaultValue="option2"
                placeholder="선택해주세요"
              />
            </div>
          </div>
        </section>

        {/* States Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>States</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Different selectbox states and interactions.
          </p>
          <div className={selectboxPageStyles.selectGroup}>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>Default</div>
              <Selectbox
                options={basicOptions}
                placeholder="기본 상태"
                showPlaceholder={true}
              />
            </div>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>Disabled</div>
              <Selectbox
                options={basicOptions}
                placeholder="비활성화 상태"
                disabled
              />
            </div>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>Required</div>
              <Selectbox
                options={basicOptions}
                placeholder="필수 필드"
                required
                showPlaceholder={true}
              />
            </div>
          </div>
        </section>

        {/* Placeholder Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>Placeholders</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Various placeholder examples and customization.
          </p>
          <div className={selectboxPageStyles.selectGroup}>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>Default</div>
              <Selectbox
                options={basicOptions}
                placeholder="선택해주세요"
                showPlaceholder={true}
              />
            </div>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>Custom</div>
              <Selectbox
                options={basicOptions}
                placeholder="원하는 옵션을 선택하세요"
                showPlaceholder={true}
              />
            </div>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>
                Auto Select First
              </div>
              <Selectbox
                options={basicOptions}
                placeholder="선택해주세요"
                showPlaceholder={false}
              />
            </div>
          </div>
        </section>

        {/* Long Options Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>Long Options List</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Selectbox with many options and scrollable dropdown.
          </p>
          <div className={selectboxPageStyles.selectGroup}>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>
                Many Options
              </div>
              <Selectbox
                options={longOptions}
                value={selectedValue2}
                onValueChange={setSelectedValue2}
                placeholder="옵션을 선택하세요"
              />
            </div>
          </div>
        </section>

        {/* Disabled Options Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>Disabled Options</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Selectbox with some disabled options.
          </p>
          <div className={selectboxPageStyles.selectGroup}>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>
                Mixed Options
              </div>
              <Selectbox
                options={disabledOptions}
                value={selectedValue3}
                onValueChange={setSelectedValue3}
                placeholder="옵션 선택"
              />
            </div>
          </div>
        </section>

        {/* Controlled Component Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>Controlled Component</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Selectbox with controlled value state.
          </p>
          <div className={selectboxPageStyles.selectGroup}>
            <div className={selectboxPageStyles.selectItem}>
              <div className={selectboxPageStyles.selectLabel}>
                Controlled Value
              </div>
              <Selectbox
                options={basicOptions}
                value={selectedValue4}
                onValueChange={setSelectedValue4}
                placeholder="선택해주세요"
              />
              <div className={selectboxPageStyles.resultText}>
                선택된 값: {selectedValue4 || '없음'}
              </div>
            </div>
          </div>
        </section>

        {/* Usage Examples Section */}
        <section className={selectboxPageStyles.section}>
          <h2 className={selectboxPageStyles.subtitle}>Usage Examples</h2>
          <p className={selectboxPageStyles.descriptionText}>
            Common selectbox usage patterns.
          </p>
          <div className={selectboxPageStyles.exampleGroup}>
            <div className={selectboxPageStyles.exampleItem}>
              <h3 className={selectboxPageStyles.exampleTitle}>
                Form Selection
              </h3>
              <div className={selectboxPageStyles.exampleSelects}>
                <Selectbox
                  options={[
                    { value: 'kr', label: '한국' },
                    { value: 'us', label: '미국' },
                    { value: 'jp', label: '일본' },
                    { value: 'cn', label: '중국' },
                  ]}
                  placeholder="국가를 선택하세요"
                  showPlaceholder={true}
                />
                <Selectbox
                  options={[
                    { value: 'm', label: '남성' },
                    { value: 'f', label: '여성' },
                    { value: 'o', label: '기타' },
                  ]}
                  placeholder="성별을 선택하세요"
                  showPlaceholder={true}
                />
              </div>
            </div>

            <div className={selectboxPageStyles.exampleItem}>
              <h3 className={selectboxPageStyles.exampleTitle}>
                Category Selection
              </h3>
              <div className={selectboxPageStyles.exampleSelects}>
                <Selectbox
                  options={[
                    { value: 'tech', label: '기술' },
                    { value: 'design', label: '디자인' },
                    { value: 'business', label: '비즈니스' },
                    { value: 'marketing', label: '마케팅' },
                  ]}
                  placeholder="카테고리를 선택하세요"
                  showPlaceholder={true}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
