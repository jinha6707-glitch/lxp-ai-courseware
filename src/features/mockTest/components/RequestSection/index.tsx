import React, { useRef, useEffect } from 'react';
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

export function RequestSection() {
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

  const handleFileRemove = (fileId: string) => {
    removeFile(fileId);
  };

  return (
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
                    onRemove={() => handleFileRemove(file.id)}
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
            />
          </div>
        </div>
      </div>
    </div>
  );
}
