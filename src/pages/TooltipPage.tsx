import React from 'react';
import { TooltipContainer } from '@/shared/components/common/Tooltip';
import { Button } from '@/shared/components/common/Button';
import * as tooltipPageStyles from './TooltipPage.css';

export function TooltipPage() {
  return (
    <main className={tooltipPageStyles.container}>
      {/* Header Section */}
      <div className={tooltipPageStyles.header}>
        <div className={tooltipPageStyles.headerContent}>
          <div className={tooltipPageStyles.headerTitle}>
            <h1 className={tooltipPageStyles.title}>Tooltip</h1>
          </div>
          <p className={tooltipPageStyles.description}>
            Reusable tooltip component that displays helpful information when
            hovering over elements. Supports four positions: top, bottom, left,
            and right. Tooltips are automatically hidden when not hovering.
          </p>
        </div>
        <div className={tooltipPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={tooltipPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={tooltipPageStyles.section}>
          <h2 className={tooltipPageStyles.subtitle}>Basic Usage</h2>
          <p className={tooltipPageStyles.descriptionText}>
            Hover over the elements to see tooltips in different positions.
          </p>
          <div className={tooltipPageStyles.tooltipGroup}>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Top</div>
              <TooltipContainer
                tooltipText="This is a top tooltip"
                position="top"
              >
                <Button variant="coursemosPrimary">Hover me (Top)</Button>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Bottom</div>
              <TooltipContainer
                tooltipText="This is a bottom tooltip"
                position="bottom"
              >
                <Button variant="coursemosPrimary">Hover me (Bottom)</Button>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Left</div>
              <TooltipContainer
                tooltipText="This is a left tooltip"
                position="left"
              >
                <Button variant="coursemosPrimary">Hover me (Left)</Button>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Right</div>
              <TooltipContainer
                tooltipText="This is a right tooltip"
                position="right"
              >
                <Button variant="coursemosPrimary">Hover me (Right)</Button>
              </TooltipContainer>
            </div>
          </div>
        </section>

        {/* Long Text Section */}
        <section className={tooltipPageStyles.section}>
          <h2 className={tooltipPageStyles.subtitle}>Long Text</h2>
          <p className={tooltipPageStyles.descriptionText}>
            Tooltips with longer text content that wraps to multiple lines.
          </p>
          <div className={tooltipPageStyles.tooltipGroup}>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>
                Long Text (Top)
              </div>
              <TooltipContainer
                tooltipText={`This is a very long tooltip text that demonstrate how the tooltip handles longer content It should wrap or truncate appropriately.`}
                position="top"
              >
                <Button variant="coursemosPrimary">Hover for long text</Button>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>
                Long Text (Bottom)
              </div>
              <TooltipContainer
                tooltipText={`Another example of a longer tooltip message
that provides more detailed information
to the user about the element they are hovering over.`}
                position="bottom"
              >
                <Button variant="coursemosPrimary">Hover for long text</Button>
              </TooltipContainer>
            </div>
          </div>
        </section>

        {/* Different Elements Section */}
        <section className={tooltipPageStyles.section}>
          <h2 className={tooltipPageStyles.subtitle}>Different Elements</h2>
          <p className={tooltipPageStyles.descriptionText}>
            Tooltips can be applied to various HTML elements.
          </p>
          <div className={tooltipPageStyles.tooltipGroup}>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Text</div>
              <TooltipContainer
                tooltipText="This is a tooltip on a text element"
                position="top"
              >
                <span className={tooltipPageStyles.textElement}>
                  Hover over this text
                </span>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Link</div>
              <TooltipContainer
                tooltipText="This is a tooltip on a link"
                position="bottom"
              >
                <a href="#" className={tooltipPageStyles.linkElement}>
                  Hover over this link
                </a>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Icon Button</div>
              <TooltipContainer
                tooltipText="This is a tooltip on an icon"
                position="right"
              >
                <button className={tooltipPageStyles.iconButton}>ℹ️</button>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Input</div>
              <TooltipContainer
                tooltipText="This input field has a tooltip"
                position="top"
              >
                <input
                  type="text"
                  placeholder="Hover over me"
                  className={tooltipPageStyles.inputElement}
                />
              </TooltipContainer>
            </div>
          </div>
        </section>

        {/* Custom Position Style Section */}
        <section className={tooltipPageStyles.section}>
          <h2 className={tooltipPageStyles.subtitle}>Custom Position Style</h2>
          <p className={tooltipPageStyles.descriptionText}>
            Tooltips with custom positioning using positionStyle prop.
          </p>
          <div className={tooltipPageStyles.tooltipGroup}>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>
                Custom Offset (Top)
              </div>
              <TooltipContainer
                tooltipText="Tooltip with custom offset"
                position="top"
                positionStyle={{ marginBottom: '16px', left: '20%' }}
              >
                <Button variant="coursemosPrimary">Custom Position</Button>
              </TooltipContainer>
            </div>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>
                Custom Offset (Right)
              </div>
              <TooltipContainer
                tooltipText="Tooltip with custom margin"
                position="right"
                positionStyle={{ marginLeft: '12px' }}
              >
                <Button variant="coursemosPrimary">Custom Margin</Button>
              </TooltipContainer>
            </div>
          </div>
        </section>

        {/* Multiple Tooltips Section */}
        <section className={tooltipPageStyles.section}>
          <h2 className={tooltipPageStyles.subtitle}>Multiple Tooltips</h2>
          <p className={tooltipPageStyles.descriptionText}>
            Multiple tooltips in the same area with different positions.
          </p>
          <div className={tooltipPageStyles.tooltipGroup}>
            <div className={tooltipPageStyles.tooltipItem}>
              <div className={tooltipPageStyles.tooltipLabel}>Multiple</div>
              <div className={tooltipPageStyles.multipleTooltips}>
                <TooltipContainer
                  tooltipText="First tooltip (Top)"
                  position="top"
                >
                  <Button variant="coursemosPrimary" size="small">
                    Button 1
                  </Button>
                </TooltipContainer>
                <TooltipContainer
                  tooltipText="Second tooltip (Bottom)"
                  position="bottom"
                >
                  <Button variant="coursemosPrimary" size="small">
                    Button 2
                  </Button>
                </TooltipContainer>
                <TooltipContainer
                  tooltipText="Third tooltip (Left)"
                  position="left"
                >
                  <Button variant="coursemosPrimary" size="small">
                    Button 3
                  </Button>
                </TooltipContainer>
                <TooltipContainer
                  tooltipText="Fourth tooltip (Right)"
                  position="right"
                >
                  <Button variant="coursemosPrimary" size="small">
                    Button 4
                  </Button>
                </TooltipContainer>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
