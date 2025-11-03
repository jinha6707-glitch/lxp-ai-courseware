import axios, { AxiosHeaders } from 'axios';
import { getCommonHeaders } from '@/shared/lib/api/client';
import {
  FileUploadCompleteRequest,
  S3PresignedURLRequest,
  UploadRealFileRequest,
} from './file.types';

export const S3PresignedURL = async ({
  file_name,
  file_size,
  file_type,
  operation,
}: S3PresignedURLRequest) => {
  const headers = await getCommonHeaders();

  const response = await axios.post(
    `${process.env.REACT_PUBLIC_BACK_API_URL}/files/presigned-url`,
    {
      file_name: file_name,
      file_size: file_size,
      file_type: file_type,
      operation: operation,
    },
    {
      headers: headers as AxiosHeaders,
      ...(headers && { 'Content-Type': 'application/json' }),
    },
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  const { file_key, presigned_url } = response.data.data;
  return { file_key, presigned_url };
};

export const uploadRealFile = async ({
  presigned_url,
  file,
}: UploadRealFileRequest) => {
  try {
    const response = await axios.put(presigned_url, file, {
      headers: {
        'Content-Type': file.type,
      },
    });

    if (!response.status) {
      throw new Error(`S3 업로드 실패: ${response.status}`);
    }

    return response.data;
  } catch (error) {
    console.error('S3 업로드 에러:', error);
    return {
      success: false,
      status: 500,
      message: error instanceof Error ? error.message : '알 수 없는 오류',
    };
  }
};

export const fileUploadComplete = async ({
  file_key,
  expected_size,
}: FileUploadCompleteRequest) => {
  const headers = await getCommonHeaders();

  const response = await axios.post(
    `${process.env.REACT_PUBLIC_BACK_API_URL}/files/upload-complete`,
    { file_key, expected_size },
    {
      headers: headers as AxiosHeaders,
      ...(headers && { 'Content-Type': 'application/json' }),
    },
  );

  return response.data;
};
