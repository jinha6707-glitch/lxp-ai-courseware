import React, { useState } from 'react';
import Popup from '@/shared/components/common/Popup';
import { Button } from '@/shared/components/common/Button';
import * as confirmDialogPageStyles from './ConfirmDialogPage.css';

export function ConfirmDialogPage() {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);

  const [result, setResult] = useState<string>('');

  const handleConfirm = (dialogName: string) => {
    setResult(`${dialogName}: 확인 버튼이 클릭되었습니다.`);
  };

  const handleCancel = (dialogName: string) => {
    setResult(`${dialogName}: 취소 버튼이 클릭되었습니다.`);
  };

  return (
    <main className={confirmDialogPageStyles.container}>
      {/* Header Section */}
      <div className={confirmDialogPageStyles.header}>
        <div className={confirmDialogPageStyles.headerContent}>
          <div className={confirmDialogPageStyles.headerTitle}>
            <h1 className={confirmDialogPageStyles.title}>ConfirmDialog</h1>
          </div>
          <p className={confirmDialogPageStyles.description}>
            확인 다이얼로그 컴포넌트를 테스트할 수 있는 페이지입니다.
          </p>
        </div>
        <div className={confirmDialogPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={confirmDialogPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={confirmDialogPageStyles.section}>
          <h2 className={confirmDialogPageStyles.subtitle}>Basic Usage</h2>
          <p className={confirmDialogPageStyles.descriptionText}>
            기본적인 확인 다이얼로그 사용 예제입니다.
          </p>
          <div className={confirmDialogPageStyles.buttonGroup}>
            <Button variant="coursemosPrimary" onClick={() => setOpen1(true)}>
              기본 다이얼로그 열기
            </Button>
          </div>
        </section>

        {/* Delete Confirmation Section */}
        <section className={confirmDialogPageStyles.section}>
          <h2 className={confirmDialogPageStyles.subtitle}>
            Delete Confirmation
          </h2>
          <p className={confirmDialogPageStyles.descriptionText}>
            삭제 확인 다이얼로그 예제입니다.
          </p>
          <div className={confirmDialogPageStyles.buttonGroup}>
            <Button variant="negaPrimary" onClick={() => setOpen2(true)}>
              삭제 확인 다이얼로그 열기
            </Button>
          </div>
        </section>

        {/* Custom Actions Section */}
        <section className={confirmDialogPageStyles.section}>
          <h2 className={confirmDialogPageStyles.subtitle}>Custom Actions</h2>
          <p className={confirmDialogPageStyles.descriptionText}>
            커스텀 액션 버튼이 있는 다이얼로그 예제입니다.
          </p>
          <div className={confirmDialogPageStyles.buttonGroup}>
            <Button variant="hierarchySecondary" onClick={() => setOpen3(true)}>
              커스텀 액션 다이얼로그 열기
            </Button>
          </div>
        </section>

        {/* Long Content Section */}
        <section className={confirmDialogPageStyles.section}>
          <h2 className={confirmDialogPageStyles.subtitle}>Long Content</h2>
          <p className={confirmDialogPageStyles.descriptionText}>
            긴 내용이 있는 다이얼로그 예제입니다.
          </p>
          <div className={confirmDialogPageStyles.buttonGroup}>
            <Button variant="neutralWhite" onClick={() => setOpen4(true)}>
              긴 내용 다이얼로그 열기
            </Button>
          </div>
        </section>

        {/* Result Display */}
        {result && (
          <section className={confirmDialogPageStyles.section}>
            <h2 className={confirmDialogPageStyles.subtitle}>Result</h2>
            <div className={confirmDialogPageStyles.resultBox}>
              <p>{result}</p>
            </div>
          </section>
        )}
      </div>

      {/* Dialogs */}
      <Popup
        open={open1}
        onOpenChange={setOpen1}
        title="기본 확인 다이얼로그"
        description="이 작업을 계속하시겠습니까?"
        leftButtonText="취소"
        rightButtonText="나가기"
        onLeftButtonClick={() => {
          handleCancel('기본 다이얼로그');
          setOpen1(false);
        }}
        onRightButtonClick={() => {
          handleConfirm('기본 다이얼로그');
          setOpen1(false);
        }}
      />

      <Popup
        open={open2}
        onOpenChange={setOpen2}
        title="삭제 확인"
        description="정말로 이 항목을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        leftButtonText="취소"
        rightButtonText="삭제"
        onLeftButtonClick={() => {
          handleCancel('삭제 확인');
          setOpen2(false);
        }}
        onRightButtonClick={() => {
          handleConfirm('삭제 확인');
          setOpen2(false);
        }}
      />

      <Popup
        open={open3}
        onOpenChange={setOpen3}
        title="커스텀 액션"
        description="다음 중 하나를 선택하세요."
        leftButtonText="나중에"
        rightButtonText="지금 바로"
        onLeftButtonClick={() => {
          handleCancel('커스텀 액션');
          setOpen3(false);
        }}
        onRightButtonClick={() => {
          handleConfirm('커스텀 액션');
          setOpen3(false);
        }}
      />

      <Popup
        open={open4}
        onOpenChange={setOpen4}
        title="긴 내용 다이얼로그"
        description="이 다이얼로그는 매우 긴 설명 텍스트를 포함하고 있습니다. 사용자가 충분한 정보를 얻을 수 있도록 상세한 설명을 제공합니다. 다이얼로그는 자동으로 높이를 조정하여 모든 내용을 표시합니다."
        leftButtonText="취소"
        rightButtonText="확인"
        onLeftButtonClick={() => {
          handleCancel('긴 내용 다이얼로그');
          setOpen4(false);
        }}
        onRightButtonClick={() => {
          handleConfirm('긴 내용 다이얼로그');
          setOpen4(false);
        }}
      />
    </main>
  );
}
