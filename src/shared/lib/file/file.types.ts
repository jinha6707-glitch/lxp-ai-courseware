export type FileIconType =
  | 'File'
  | 'Video'
  | 'multichoice'
  | 'truefalse'
  | 'shortanswer'
  | 'essay';

export type FileType =
  | '.jpg'
  | '.jpeg'
  | '.png'
  | '.pdf'
  | '.doc'
  | '.docx'
  | '.hwp'
  | '.hwpx'
  | '.xls'
  | '.xlsx'
  | '.txt'
  | '.md';

export interface S3PresignedURLRequest {
  file_name: string;
  file_size: number;
  file_type: FileType;
  operation: 'UPLOAD' | 'DOWNLOAD';
}

export interface UploadRealFileRequest {
  presigned_url: string;
  file: File;
}

export interface FileUploadCompleteRequest {
  file_key: string;
  expected_size: number;
}
