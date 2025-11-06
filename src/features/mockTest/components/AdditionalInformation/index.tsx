import React, { useState, useRef, useEffect } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/shared/components/common/Accordion';
import { Selectbox } from '@/shared/components/common/Selectbox';
import { TextInput } from '@/shared/components/common/TextInput';
import { Textarea } from '@/shared/components/common/Textarea';
import { useMockTestRequestStore } from '@/features/mockTest/store/useMockTestRequestStore';
import * as styles from './AdditionalInformation.css';
import arrowDropUpIcon from '@/assets/accordion-up.svg';
import arrowDropDownIcon from '@/assets/accordion-down.svg';
import { ProblemType } from '@/features/mockTest/types/mockTest';

export function AdditionalInformation() {
  const {
    additionalInfo,
    setProblemType,
    setProblemLanguage,
    setLearningComprehension,
    setKeywords,
    setAdditionalRequests,
  } = useMockTestRequestStore();

  const [accordionValue, setAccordionValue] =
    useState<string>('additional-info');
  const additionalRequestsRef = useRef<HTMLDivElement>(null);

  const problemTypeOptions = [
    { value: '자동', label: '자동' },
    { value: '수동', label: '수동' },
  ];

  const languageOptions = [
    { value: 'ko', label: '한국어' },
    { value: 'en', label: 'English' },
    { value: 'ja', label: '日本語' },
    { value: 'zh', label: '中文' },
  ];

  // 아코디언이 열렸을 때 추가 요청 사항 필드로 스크롤 이동
  useEffect(() => {
    if (accordionValue === 'additional-info' && additionalRequestsRef.current) {
      // 약간의 지연을 두어 아코디언 애니메이션이 완료된 후 스크롤
      setTimeout(() => {
        additionalRequestsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        });
      }, 300);
    }
  }, [accordionValue]);

  const handleAccordionChange = (value: string | string[]) => {
    const newValue = Array.isArray(value) ? value[0] : value;
    setAccordionValue(newValue || '');
  };

  return (
    <div className={styles.container}>
      <Accordion
        type="single"
        collapsible
        defaultValue="additional-info"
        value={accordionValue}
        onValueChange={handleAccordionChange}
      >
        <AccordionItem value="additional-info">
          <AccordionTrigger
            title="추가 입력 사항"
            icon={
              <img
                src={
                  accordionValue === 'additional-info'
                    ? arrowDropUpIcon
                    : arrowDropDownIcon
                }
                alt={
                  accordionValue === 'additional-info'
                    ? 'arrow-up'
                    : 'arrow-down'
                }
              />
            }
            iconPosition="right"
          />
          <AccordionContent>
            <div className={styles.form}>
              {/* 문제 유형 */}
              <div className={styles.rowField}>
                <label className={styles.label}>문제 유형</label>
                <div className={styles.selectboxWrapper}>
                  <Selectbox
                    options={problemTypeOptions}
                    value={additionalInfo.problemType}
                    onValueChange={(value) =>
                      setProblemType(value as ProblemType)
                    }
                    placeholder="자동"
                    showPlaceholder={false}
                    size="medium"
                  />
                </div>
              </div>

              {/* 문제 언어 */}
              <div className={styles.rowField}>
                <label className={styles.label}>문제 언어</label>
                <div className={styles.selectboxWrapper}>
                  <Selectbox
                    options={languageOptions}
                    value={additionalInfo.problemLanguage}
                    onValueChange={setProblemLanguage}
                    placeholder="언어 선택"
                    size="medium"
                  />
                </div>
              </div>

              {/* 학습 이해도 */}
              <div className={styles.rowField}>
                <label className={styles.label}>학습 이해도</label>
                <div className={styles.inputWrapper}>
                  <TextInput
                    value={additionalInfo.learningComprehension}
                    onChange={setLearningComprehension}
                    placeholder="전공 여부, 선수 지식 수준 등 현재 수준을 작성해 주세요"
                  />
                </div>
              </div>

              {/* 핵심 단어 */}
              <div className={styles.rowField}>
                <label className={styles.label}>핵심 단어</label>
                <div className={styles.inputWrapper}>
                  <TextInput
                    value={additionalInfo.keywords}
                    onChange={setKeywords}
                    placeholder="생성할 문제에 핵심이 되는 단어를 #으로 구분해서 작성해 주세요 ex. #키워드 #키워드"
                  />
                </div>
              </div>

              {/* 추가 요청 사항 */}
              <div ref={additionalRequestsRef} className={styles.columnField}>
                <label className={styles.label}>추가 요청 사항</label>
                <div className={styles.inputWrapper}>
                  <Textarea
                    value={additionalInfo.additionalRequests}
                    onChange={setAdditionalRequests}
                    placeholder="문제를 생성할 때 참고되었으면 하는 의견을 자유롭게 남겨 주세요"
                  />
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
