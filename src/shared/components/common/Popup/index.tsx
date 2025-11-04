import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as styles from './Popup.css';
import closeIcon from '@/assets/close.svg';
import Button from '../Button';

interface PopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  leftButtonText: string;
  rightButtonText: string;
  onLeftButtonClick: () => void;
  onRightButtonClick: () => void;
}

const Popup = ({
  open,
  onOpenChange,
  title,
  description,
  leftButtonText,
  rightButtonText,
  onLeftButtonClick,
  onRightButtonClick,
}: PopupProps) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content}>
          <div className={styles.header}>
            <Dialog.Title className={styles.title}>{title}</Dialog.Title>
            <Dialog.Close className={styles.closeButton}>
              <img src={closeIcon} alt="close" />
            </Dialog.Close>
          </div>

          <div className={styles.body}>
            <Dialog.Description className={styles.description}>
              {description}
            </Dialog.Description>
          </div>

          <div className={styles.footer}>
            <Button
              size="small"
              variant="neutralWhite"
              borderColor="border-hierarchy-quaternary"
              onClick={(e) => {
                e.preventDefault();
                onOpenChange(false);
                onLeftButtonClick();
              }}
              className={styles.popupButton}
            >
              {leftButtonText}
            </Button>
            <Button
              size="small"
              variant="negaPrimary"
              onClick={(e) => {
                e.preventDefault();
                onOpenChange(false);
                onRightButtonClick();
              }}
              className={styles.popupButton}
            >
              {rightButtonText}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default Popup;
