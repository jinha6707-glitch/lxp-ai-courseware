import React, { useState } from 'react';
import { Filebox } from '@/shared/components/common/Filebox';
import * as fileboxPageStyles from './FileboxPage.css';

export function FileboxPage() {
  const [files1, setFiles1] = useState([
    { id: '1', fileName: '파일이름.png', fileSize: '400K' },
  ]);
  const [files2, setFiles2] = useState([
    { id: '1', fileName: 'document.pdf', fileSize: '2.5MB' },
    { id: '2', fileName: 'image.jpg', fileSize: '1.2MB' },
    { id: '3', fileName: 'video.mp4', fileSize: '150MB' },
  ]);
  const [files3, setFiles3] = useState([
    { id: '1', fileName: 'short.txt', fileSize: '5KB' },
  ]);
  const [files4, setFiles4] = useState([
    {
      id: '1',
      fileName:
        'very-long-file-name-that-might-overflow-the-container-width.pdf',
      fileSize: '3.2MB',
    },
  ]);
  const [files5, setFiles5] = useState([
    { id: '1', fileName: '파일이름.png', fileSize: '400K' },
  ]);

  type FileItem = {
    id: string;
    fileName: string;
    fileSize: string;
  };

  const handleRemove = (
    files: FileItem[],
    setFiles: React.Dispatch<React.SetStateAction<FileItem[]>>,
    id: string,
  ) => {
    setFiles(files.filter((file) => file.id !== id));
  };

  return (
    <main className={fileboxPageStyles.container}>
      {/* Header Section */}
      <div className={fileboxPageStyles.header}>
        <div className={fileboxPageStyles.headerContent}>
          <div className={fileboxPageStyles.headerTitle}>
            <h1 className={fileboxPageStyles.title}>Filebox</h1>
          </div>
          <p className={fileboxPageStyles.description}>
            Reusable filebox component for displaying file information with file
            name and size. Supports file removal functionality with customizable
            styling.
          </p>
        </div>
        <div className={fileboxPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={fileboxPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>Basic Usage</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Basic filebox with default styling.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Default</div>
              <Filebox fileName="파일이름.png" fileSize="400K" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>With Remove</div>
              <Filebox
                fileName="document.pdf"
                fileSize="2.5MB"
                onRemove={() => console.log('File removed')}
              />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>
                Without Remove
              </div>
              <Filebox fileName="image.jpg" fileSize="1.2MB" />
            </div>
          </div>
        </section>

        {/* File Sizes Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>File Sizes</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Various file size formats.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Small (KB)</div>
              <Filebox fileName="small-file.txt" fileSize="5KB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Medium (MB)</div>
              <Filebox fileName="medium-file.pdf" fileSize="2.5MB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Large (GB)</div>
              <Filebox fileName="large-file.zip" fileSize="1.2GB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>
                Custom Format
              </div>
              <Filebox fileName="custom-file.xyz" fileSize="400K" />
            </div>
          </div>
        </section>

        {/* File Types Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>File Types</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Different file types and extensions.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Image</div>
              <Filebox fileName="photo.jpg" fileSize="850KB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Document</div>
              <Filebox fileName="report.docx" fileSize="1.8MB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Video</div>
              <Filebox fileName="presentation.mp4" fileSize="125MB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Archive</div>
              <Filebox fileName="archive.zip" fileSize="45MB" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Code</div>
              <Filebox fileName="script.js" fileSize="12KB" />
            </div>
          </div>
        </section>

        {/* Long File Names Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>Long File Names</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Filebox with long file names that overflow.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Long Name</div>
              <Filebox
                fileName="very-long-file-name-that-might-overflow-the-container-width-and-should-be-truncated.pdf"
                fileSize="3.2MB"
              />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>
                Long Name with Remove
              </div>
              <Filebox
                fileName="another-very-long-file-name-with-many-words-and-characters-that-exceeds-normal-width.jpg"
                fileSize="850KB"
                onRemove={() => console.log('Removed')}
              />
            </div>
          </div>
        </section>

        {/* Multiple Files Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>Multiple Files</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Displaying multiple fileboxes in a list.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>File List</div>
              <div className={fileboxPageStyles.fileList}>
                {files2.map((file) => (
                  <Filebox
                    key={file.id}
                    fileName={file.fileName}
                    fileSize={file.fileSize}
                    onRemove={() => handleRemove(files2, setFiles2, file.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Example Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>Interactive Example</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Click the remove button to delete files.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>
                Removable Files
              </div>
              <div className={fileboxPageStyles.fileList}>
                {files1.length > 0 ? (
                  files1.map((file) => (
                    <Filebox
                      key={file.id}
                      fileName={file.fileName}
                      fileSize={file.fileSize}
                      onRemove={() => handleRemove(files1, setFiles1, file.id)}
                    />
                  ))
                ) : (
                  <p className={fileboxPageStyles.emptyText}>
                    모든 파일이 제거되었습니다.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Korean File Names Section */}
        <section className={fileboxPageStyles.section}>
          <h2 className={fileboxPageStyles.subtitle}>Korean File Names</h2>
          <p className={fileboxPageStyles.descriptionText}>
            Filebox with Korean file names.
          </p>
          <div className={fileboxPageStyles.fileboxGroup}>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>Korean Name</div>
              <Filebox fileName="파일이름.png" fileSize="400K" />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>
                Korean with Remove
              </div>
              <Filebox
                fileName="문서.pdf"
                fileSize="1.5MB"
                onRemove={() => console.log('Removed')}
              />
            </div>
            <div className={fileboxPageStyles.fileboxItem}>
              <div className={fileboxPageStyles.fileboxLabel}>
                Mixed Korean/English
              </div>
              <Filebox fileName="한글파일_english.pdf" fileSize="2.3MB" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
