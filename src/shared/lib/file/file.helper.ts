import multipleIcon from '@/assets/multiple_choice.svg';
import oxIcon from '@/assets/ox.svg';
import shortanswerIcon from '@/assets/short.svg';
import essayIcon from '@/assets/essay.svg';
import etcIcon from '@/assets/etc.svg';
import fileIcon from '@/assets/file.svg';
import videoIcon from '@/assets/file.svg';
import { FileIconType } from './file.types';

export const getFileExtension = (fileName: string): string => {
  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex === -1) return '';
  return fileName.substring(lastDotIndex).toLowerCase();
};

export const getFileIcon = (type: FileIconType): string => {
  const icon =
    type === 'File'
      ? fileIcon
      : type === 'Video'
      ? videoIcon
      : type === 'multichoice'
      ? multipleIcon
      : type === 'truefalse'
      ? oxIcon
      : type === 'shortanswer'
      ? shortanswerIcon
      : type === 'essay'
      ? essayIcon
      : etcIcon;
  return icon;
};
