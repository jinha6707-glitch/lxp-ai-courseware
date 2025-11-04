import React, { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/shared/components/common/Accordion';
import arrowDropDownIcon from '@/assets/accordion-down.svg';
import * as accordionPageStyles from './AccordionPage.css';

export function AccordionPage() {
  const [singleValue, setSingleValue] = useState<string>('');
  const [multipleValue, setMultipleValue] = useState<string[]>([]);

  return (
    <main className={accordionPageStyles.container}>
      {/* Header Section */}
      <div className={accordionPageStyles.header}>
        <div className={accordionPageStyles.headerContent}>
          <div className={accordionPageStyles.headerTitle}>
            <h1 className={accordionPageStyles.title}>Accordion</h1>
          </div>
          <p className={accordionPageStyles.description}>
            Reusable accordion component built with Radix UI for collapsible
            content sections. Supports single and multiple item selection with
            smooth animations and accessibility features.
          </p>
        </div>
        <div className={accordionPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={accordionPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>Basic Usage</h2>
          <p className={accordionPageStyles.descriptionText}>
            Basic accordion with default styling.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger
                  title="첫 번째 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>이것은 첫 번째 아코디언 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger
                  title="두 번째 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>이것은 두 번째 아코디언 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger
                  title="세 번째 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>이것은 세 번째 아코디언 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Single Type Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>Single Type</h2>
          <p className={accordionPageStyles.descriptionText}>
            Only one item can be open at a time.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion
              type="single"
              collapsible
              value={singleValue}
              onValueChange={(value) => setSingleValue(value as string)}
            >
              <AccordionItem value="single-1">
                <AccordionTrigger
                  title="Single Item 1"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>
                    Single 타입에서는 한 번에 하나의 항목만 열릴 수 있습니다. 이
                    항목을 열면 다른 항목은 자동으로 닫힙니다.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="single-2">
                <AccordionTrigger
                  title="Single Item 2"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>두 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="single-3">
                <AccordionTrigger
                  title="Single Item 3"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>세 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Multiple Type Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>Multiple Type</h2>
          <p className={accordionPageStyles.descriptionText}>
            Multiple items can be open at the same time.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion
              type="multiple"
              value={multipleValue}
              onValueChange={(value) => setMultipleValue(value as string[])}
            >
              <AccordionItem value="multiple-1">
                <AccordionTrigger
                  title="Multiple Item 1"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>
                    Multiple 타입에서는 여러 항목을 동시에 열 수 있습니다. 이
                    항목과 다른 항목을 동시에 열어보세요.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="multiple-2">
                <AccordionTrigger
                  title="Multiple Item 2"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>두 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="multiple-3">
                <AccordionTrigger
                  title="Multiple Item 3"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>세 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* With Description Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>With Description</h2>
          <p className={accordionPageStyles.descriptionText}>
            Accordion items with title and description.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion type="single" collapsible>
              <AccordionItem value="desc-1">
                <AccordionTrigger
                  title="제목이 있는 항목"
                  description="이것은 설명 텍스트입니다"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>
                    제목과 설명이 함께 표시되는 아코디언 항목입니다. 설명은 제목
                    아래에 작은 글씨로 표시됩니다.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="desc-2">
                <AccordionTrigger
                  title="또 다른 항목"
                  description="설명 텍스트를 포함한 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>두 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="desc-3">
                <AccordionTrigger
                  title="세 번째 항목"
                  description="긴 설명 텍스트를 포함한 항목으로 여러 줄에 걸쳐 표시될 수 있습니다"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>세 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Without Icon Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>Without Icon</h2>
          <p className={accordionPageStyles.descriptionText}>
            Accordion items without icon.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion type="single" collapsible>
              <AccordionItem value="no-icon-1">
                <AccordionTrigger title="아이콘 없는 항목 1" />
                <AccordionContent>
                  <p>아이콘 없이 표시되는 아코디언 항목입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="no-icon-2">
                <AccordionTrigger title="아이콘 없는 항목 2" />
                <AccordionContent>
                  <p>두 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Long Content Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>Long Content</h2>
          <p className={accordionPageStyles.descriptionText}>
            Accordion items with long content.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion type="single" collapsible>
              <AccordionItem value="long-1">
                <AccordionTrigger
                  title="긴 내용이 있는 항목"
                  description="이 항목은 긴 내용을 포함하고 있습니다"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <div>
                    <p>
                      이것은 아코디언 항목 내부에 표시되는 긴 내용입니다. 여러
                      문단으로 구성되어 있으며, 스크롤이 필요할 수 있습니다.
                    </p>
                    <p>
                      아코디언은 접을 수 있는 콘텐츠 섹션을 제공하여 사용자가
                      필요한 정보만 볼 수 있도록 도와줍니다. 이를 통해 화면
                      공간을 효율적으로 활용할 수 있습니다.
                    </p>
                    <p>
                      긴 내용이 포함된 경우에도 아코디언은 부드럽게 애니메이션
                      효과와 함께 펼쳐지고 접히며, 사용자 경험을 향상시킵니다.
                    </p>
                    <ul>
                      <li>첫 번째 목록 항목</li>
                      <li>두 번째 목록 항목</li>
                      <li>세 번째 목록 항목</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="long-2">
                <AccordionTrigger
                  title="또 다른 긴 내용 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <div>
                    <h3>부제목</h3>
                    <p>
                      이 항목도 긴 내용을 포함하고 있습니다. 여러 종류의
                      콘텐츠가 포함될 수 있습니다.
                    </p>
                    <p>
                      아코디언 컴포넌트는 다양한 상황에서 유용하게 사용될 수
                      있으며, FAQ 섹션이나 설정 메뉴 등에서 자주 볼 수 있습니다.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Default Value Section */}
        <section className={accordionPageStyles.section}>
          <h2 className={accordionPageStyles.subtitle}>Default Value</h2>
          <p className={accordionPageStyles.descriptionText}>
            Accordion with default open item.
          </p>
          <div className={accordionPageStyles.accordionGroup}>
            <Accordion type="single" collapsible defaultValue="default-2">
              <AccordionItem value="default-1">
                <AccordionTrigger
                  title="첫 번째 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>첫 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="default-2">
                <AccordionTrigger
                  title="두 번째 항목 (기본 열림)"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>
                    이 항목은 기본적으로 열려있는 상태로 표시됩니다.
                    defaultValue prop을 사용하여 설정할 수 있습니다.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="default-3">
                <AccordionTrigger
                  title="세 번째 항목"
                  icon={<img src={arrowDropDownIcon} alt="arrow" />}
                />
                <AccordionContent>
                  <p>세 번째 항목의 내용입니다.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </div>
    </main>
  );
}
