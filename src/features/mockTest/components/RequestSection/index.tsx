import React, { useRef, useEffect, useState } from 'react';
import { Selectbox } from '@/shared/components/common/Selectbox';
import { Textarea } from '@/shared/components/common/Textarea';
import { Button } from '@/shared/components/common/Button';
import { Filebox } from '@/shared/components/common/Filebox';
import { useMockTestRequestStore } from '@/features/mockTest/store/useMockTestRequestStore';
import {
  getLectureRanges,
  getRangeFiles,
} from '@/features/mockTest/api/mockTest.api';
import { useIsMobile } from '@/shared/hooks/useIsMobile';
import * as styles from './RequestSection.css';
import plusIcon from '@/assets/plus.svg';
import { lectureOptions, problemCountOptions } from '../../constants';
import { typo } from '@/shared/styles/typo.css';
import starIcon from '@/assets/star.svg';
import lightbulbIcon from '@/assets/lightbulb.svg';
import { AdditionalInformation } from '../AdditionalInformation';
import Popup from '@/shared/components/common/Popup';

export function RequestSection() {
  const [purposeError, setPurposeError] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showDeleteFilePopup, setShowDeleteFilePopup] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();
  const {
    requestInfo,
    rangeOptions,
    setLectureId,
    setRangeStart,
    setRangeEnd,
    setProblemCount,
    setMockTestPurpose,
    setRangeOptions,
    selectedFiles,
    addFile,
    addFiles,
    removeFile,
    clearApiFiles,
  } = useMockTestRequestStore();

  // 강의 선택 시 범위 옵션 가져오기
  useEffect(() => {
    const fetchRanges = async () => {
      if (!requestInfo.lectureId) {
        setRangeOptions([]);
        setRangeStart('');
        setRangeEnd('');
        clearApiFiles();
        return;
      }

      try {
        const response = await getLectureRanges(requestInfo.lectureId);
        setRangeOptions(response.ranges);
      } catch (error) {
        console.error('범위 옵션 가져오기 실패:', error);
        setRangeOptions([]);
      }
    };

    fetchRanges();
  }, [
    requestInfo.lectureId,
    setRangeOptions,
    setRangeStart,
    setRangeEnd,
    clearApiFiles,
  ]);

  // 범위 선택 시 파일 가져오기
  useEffect(() => {
    const fetchFiles = async () => {
      if (
        !requestInfo.lectureId ||
        !requestInfo.rangeStart ||
        !requestInfo.rangeEnd
      ) {
        clearApiFiles();
        return;
      }

      try {
        const response = await getRangeFiles(
          requestInfo.lectureId,
          requestInfo.rangeStart,
          requestInfo.rangeEnd,
        );

        // API에서 받은 파일들을 source: 'api'로 표시
        const apiFiles = response.files.map((file) => ({
          ...file,
          source: 'api' as const,
        }));

        clearApiFiles();
        addFiles(apiFiles);
      } catch (error) {
        console.error('파일 목록 가져오기 실패:', error);
        clearApiFiles();
      }
    };

    fetchFiles();
  }, [
    requestInfo.lectureId,
    requestInfo.rangeStart,
    requestInfo.rangeEnd,
    addFiles,
    clearApiFiles,
  ]);

  const handleLocalFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const fileSize = formatFileSize(file.size);

      // 중복 체크 (파일명과 크기로 비교)
      const isDuplicate = selectedFiles.some(
        (existingFile) =>
          existingFile.fileName === file.name &&
          existingFile.fileSize === fileSize,
      );

      if (!isDuplicate) {
        addFile({
          id: `${Date.now()}-${Math.random()}`,
          fileName: file.name,
          fileSize: fileSize,
          source: 'local',
        });
      }
    });

    // 같은 파일을 다시 선택할 수 있도록 input value 초기화
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)}K`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
  };

  const handleFileRemoveClick = (fileId: string) => {
    setFileToDelete(fileId);
    setShowDeleteFilePopup(true);
  };

  const handleFileDeleteConfirm = () => {
    if (fileToDelete) {
      removeFile(fileToDelete);
      setFileToDelete(null);
    }
    setShowDeleteFilePopup(false);
  };

  const handleFileDeleteCancel = () => {
    setFileToDelete(null);
    setShowDeleteFilePopup(false);
  };

  const handleCreateMockTest = () => {
    if (requestInfo.mockTestPurpose.trim() === '') {
      setPurposeError(true);
      return;
    }

    console.log(requestInfo);
  };

  const handlePopupClose = () => {
    setShowPopup(false);
  };

  return (
    <section>
      <header className={styles.header}>
        <h1 className={isMobile ? typo['heading-sm'] : typo['heading-md']}>
          모의시험
        </h1>
        <img src={starIcon} alt="star" className={styles.starIcon} />
      </header>
      <div className={styles.content}>
        <img
          src={lightbulbIcon}
          alt="lightbulb"
          className={styles.lightbulbIcon}
        />
        <span className={styles.contentText + ' ' + typo['label-sm-400']}>
          안내 문구 구상 필요
        </span>
      </div>

      <div className={styles.container}>
        <div className={styles.form}>
          {/* 강의 선택 */}
          <div className={styles.rowField}>
            <label className={styles.label}>강의 선택</label>
            <div className={styles.selectboxWrapper}>
              <Selectbox
                options={lectureOptions}
                value={requestInfo.lectureId}
                onValueChange={setLectureId}
                placeholder="강의 선택"
                size="medium"
              />
            </div>
          </div>

          {/* 범위 선택 */}
          <div className={styles.rowField}>
            <label className={styles.label}>범위 선택</label>
            <div className={styles.rangeWrapper}>
              <div className={styles.rangeSelectbox}>
                <Selectbox
                  options={rangeOptions}
                  value={requestInfo.rangeStart}
                  onValueChange={setRangeStart}
                  placeholder="강의 선택"
                  size="medium"
                  disabled={!requestInfo.lectureId || rangeOptions.length === 0}
                />
              </div>
              <span className={styles.rangeSeparator}>~</span>
              <div className={styles.rangeSelectbox}>
                <Selectbox
                  options={rangeOptions}
                  value={requestInfo.rangeEnd}
                  onValueChange={setRangeEnd}
                  placeholder="강의 선택"
                  size="medium"
                  disabled={!requestInfo.lectureId || rangeOptions.length === 0}
                />
              </div>
            </div>
          </div>

          {/* 문제 내용 */}
          <div className={styles.rowField}>
            <label className={styles.label}>문제 내용</label>
            <div className={styles.inputWrapper}>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                style={{ display: 'none' }}
                onChange={handleFileInputChange}
              />
              <div className={styles.fileSelectButtonWrapper}>
                <Button
                  variant="neutralWhite"
                  size={isMobile ? 'medium' : 'small'}
                  borderColor="border-hierarchy-quaternary"
                  onClick={handleLocalFileSelect}
                  rightIcon={<img src={plusIcon} alt="plus" />}
                >
                  파일 선택
                </Button>
              </div>
              {selectedFiles.length > 0 && (
                <div className={styles.fileList}>
                  {selectedFiles.map((file) => (
                    <Filebox
                      key={file.id}
                      fileName={file.fileName}
                      fileSize={file.fileSize}
                      onRemove={() => handleFileRemoveClick(file.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 문제 개수 */}
          <div className={styles.rowField}>
            <label className={styles.label}>문제 개수</label>
            <div className={styles.problemCountWrapper}>
              <div className={styles.problemCountSelectbox}>
                <Selectbox
                  options={problemCountOptions}
                  value={requestInfo.problemCount}
                  onValueChange={setProblemCount}
                  placeholder="5"
                  showPlaceholder={false}
                  size="medium"
                />
              </div>
              <span className={styles.unit}>개</span>
            </div>
          </div>

          {/* 모의시험 목적 */}
          <div className={styles.columnField}>
            <label className={styles.label}>모의시험 목적</label>
            <div className={styles.inputWrapper}>
              <Textarea
                value={requestInfo.mockTestPurpose}
                onChange={setMockTestPurpose}
                placeholder="ex. 해당 강의 진도에 맞게 학습을 이해하고 있는지 확인하고 싶어"
                error={purposeError}
                errorMessage="모의시험의 목적을 작성해 주세요."
              />
            </div>
          </div>
        </div>
      </div>

      <AdditionalInformation />

      <div className={styles.buttonWrapper}>
        <Button
          variant="neutralWhite"
          backgroundColor="background-neutral-white"
          borderColor="border-hierarchy-quaternary"
          textColor="text-hierarchy-secondary"
          size="medium"
          className={styles.cancelButton}
          onClick={() => setShowPopup(true)}
        >
          취소
        </Button>
        <Button
          variant="coursemosPrimary"
          size="medium"
          className={styles.createButton}
          onClick={handleCreateMockTest}
        >
          시험 생성
        </Button>
      </div>

      <Popup
        open={showPopup}
        onOpenChange={setShowPopup}
        title="모의시험 나가기"
        description="생성하기 전 화면을 나가면 진행 중이던 내용은 모두 삭제됩니다."
        leftButtonText="취소"
        rightButtonText="나가기"
        onLeftButtonClick={() => setShowPopup(false)}
        onRightButtonClick={handlePopupClose}
      />

      <Popup
        open={showDeleteFilePopup}
        onOpenChange={setShowDeleteFilePopup}
        title="파일 삭제"
        description="파일을 정말 삭제하시겠습니까?"
        leftButtonText="취소"
        rightButtonText="삭제"
        onLeftButtonClick={handleFileDeleteCancel}
        onRightButtonClick={handleFileDeleteConfirm}
      />
    </section>
  );
}
