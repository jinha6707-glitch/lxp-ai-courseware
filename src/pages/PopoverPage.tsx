import React from 'react';
import { PopoverContainer } from '@/shared/components/common/Popover';
import { Button } from '@/shared/components/common/Button';
import TagButton from '@/shared/components/common/TagButton';
import * as popoverPageStyles from './PopoverPage.css';

export function PopoverPage() {
  const handleFileClick = (fileName: string) => {
    console.log(`파일 클릭됨: ${fileName}`);
    alert(`파일 "${fileName}"을(를) 다운로드하거나 열겠습니다.`);
  };

  return (
    <main className={popoverPageStyles.container}>
      {/* Header Section */}
      <div className={popoverPageStyles.header}>
        <div className={popoverPageStyles.headerContent}>
          <div className={popoverPageStyles.headerTitle}>
            <h1 className={popoverPageStyles.title}>Popover</h1>
          </div>
          <p className={popoverPageStyles.description}>
            Reusable popover component that displays structured content when
            hovering over elements. Unlike tooltips, popovers can contain
            clickable content and are ideal for showing file previews, detailed
            information, or interactive elements. Supports four positions: top,
            bottom, left, and right.
          </p>
        </div>
        <div className={popoverPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={popoverPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>Basic Usage</h2>
          <p className={popoverPageStyles.descriptionText}>
            Hover over the elements to see popovers in different positions.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Top</div>
              <PopoverContainer
                header="첨부파일"
                name="document.pdf"
                onNameClick={() => handleFileClick('document.pdf')}
                position="top"
              >
                <Button variant="coursemosPrimary" size="small">
                  Hover me (Top)
                </Button>
              </PopoverContainer>
            </div>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Bottom</div>
              <PopoverContainer
                header="첨부파일"
                name="presentation.pptx"
                onNameClick={() => handleFileClick('presentation.pptx')}
                position="bottom"
              >
                <Button variant="coursemosPrimary" size="small">
                  Hover me (Bottom)
                </Button>
              </PopoverContainer>
            </div>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Left</div>
              <PopoverContainer
                header="첨부파일"
                name="image.jpg"
                onNameClick={() => handleFileClick('image.jpg')}
                position="left"
              >
                <Button variant="coursemosPrimary" size="small">
                  Hover me (Left)
                </Button>
              </PopoverContainer>
            </div>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Right</div>
              <PopoverContainer
                header="첨부파일"
                name="video.mp4"
                onNameClick={() => handleFileClick('video.mp4')}
                position="right"
              >
                <Button variant="coursemosPrimary" size="small">
                  Hover me (Right)
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>

        {/* With Footer Content Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>With Footer Content</h2>
          <p className={popoverPageStyles.descriptionText}>
            Popovers can include additional content like tags or buttons in the
            footer.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>
                With Tag Button
              </div>
              <PopoverContainer
                header="첨부파일"
                name="Lerning Intelligence_0205이헌영 복사본.pdf"
                onNameClick={() =>
                  handleFileClick('Lerning Intelligence_0205이헌영 복사본.pdf')
                }
                position="right"
                footerContent={
                  <div className={popoverPageStyles.footerTags}>
                    <TagButton type="기억" />
                    <TagButton type="이해" />
                  </div>
                }
              >
                <Button variant="coursemosPrimary" size="small">
                  파일 보기
                </Button>
              </PopoverContainer>
            </div>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>
                With Multiple Tags
              </div>
              <PopoverContainer
                header="첨부파일"
                name="course-material.zip"
                onNameClick={() => handleFileClick('course-material.zip')}
                position="right"
                footerContent={
                  <div className={popoverPageStyles.footerTags}>
                    <TagButton type="적용" />
                    <TagButton type="분석" />
                    <TagButton type="평가" />
                  </div>
                }
              >
                <Button variant="coursemosPrimary" size="small">
                  자료 보기
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>

        {/* Different Elements Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>Different Elements</h2>
          <p className={popoverPageStyles.descriptionText}>
            Popovers can be attached to various HTML elements.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Text Link</div>
              <PopoverContainer
                header="첨부파일"
                name="document.pdf"
                onNameClick={() => handleFileClick('document.pdf')}
                position="bottom"
              >
                <span className={popoverPageStyles.textLink}>
                  첨부파일 보기
                </span>
              </PopoverContainer>
            </div>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Icon Button</div>
              <PopoverContainer
                header="첨부파일"
                name="image.png"
                onNameClick={() => handleFileClick('image.png')}
                position="right"
              >
                <button className={popoverPageStyles.iconButton}>📎</button>
              </PopoverContainer>
            </div>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>
                Custom Button
              </div>
              <PopoverContainer
                header="첨부파일"
                name="report.docx"
                onNameClick={() => handleFileClick('report.docx')}
                position="top"
              >
                <Button variant="hierarchySecondary" size="small">
                  파일 미리보기
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>

        {/* Long File Names Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>Long File Names</h2>
          <p className={popoverPageStyles.descriptionText}>
            Popovers handle long file names gracefully.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>Long Name</div>
              <PopoverContainer
                header="첨부파일"
                name="very-long-file-name-that-might-overflow-the-container-width-and-should-be-handled-properly.pdf"
                onNameClick={() =>
                  handleFileClick(
                    'very-long-file-name-that-might-overflow-the-container-width-and-should-be-handled-properly.pdf',
                  )
                }
                position="right"
              >
                <Button variant="coursemosPrimary" size="small">
                  긴 파일명 보기
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>

        {/* Without Header Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>Without Header</h2>
          <p className={popoverPageStyles.descriptionText}>
            Popovers can be displayed without a header.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>No Header</div>
              <PopoverContainer
                name="document.pdf"
                onNameClick={() => handleFileClick('document.pdf')}
                position="right"
              >
                <Button variant="coursemosPrimary" size="small">
                  헤더 없음
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>

        {/* Without Description Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>Without Description</h2>
          <p className={popoverPageStyles.descriptionText}>
            Popovers can be displayed without a description.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>
                No Description
              </div>
              <PopoverContainer
                header="첨부파일"
                name="file.zip"
                onNameClick={() => handleFileClick('file.zip')}
                position="right"
              >
                <Button variant="coursemosPrimary" size="small">
                  설명 없음
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>

        {/* Real-world Example Section */}
        <section className={popoverPageStyles.section}>
          <h2 className={popoverPageStyles.subtitle}>Real-world Example</h2>
          <p className={popoverPageStyles.descriptionText}>
            Example inspired by the actual use case with Korean file names.
          </p>
          <div className={popoverPageStyles.popoverGroup}>
            <div className={popoverPageStyles.popoverItem}>
              <div className={popoverPageStyles.popoverLabel}>
                첨부파일 예시
              </div>
              <PopoverContainer
                header="첨부파일"
                name="Lerning Intelligence_0205이헌영 복사본.pdf"
                onNameClick={() =>
                  handleFileClick('Lerning Intelligence_0205이헌영 복사본.pdf')
                }
                position="right"
                footerContent={
                  <div className={popoverPageStyles.footerTags}>
                    <span className={popoverPageStyles.footerTag}>
                      Lerning Intelligen...
                    </span>
                  </div>
                }
              >
                <Button variant="coursemosPrimary" size="small">
                  첨부파일 보기
                </Button>
              </PopoverContainer>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
