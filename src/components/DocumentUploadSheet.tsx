import { useRef } from 'react';
import { Camera, FileCheck, FolderOpen, X } from 'lucide-react';
import { TranslationBundle } from '../data/translations';
import { DocumentId, UploadedDocument } from '../types/jansahay';
import { generateSampleDocumentPreview } from '../utils/sampleDocs';

interface DocumentUploadSheetProps {
  docId: DocumentId | null;
  t: TranslationBundle;
  onUploadComplete: (docId: DocumentId, payload: UploadedDocument) => void;
  onClose: () => void;
}

export function DocumentUploadSheet({
  docId,
  t,
  onUploadComplete,
  onClose,
}: DocumentUploadSheetProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!docId) return null;

  const docDef = t.documents.docDefs[docId];
  const todayLabel = '27 Nov 2026';

  const handleSimulatedCapture = (isSample: boolean) => {
    const previewUrl = generateSampleDocumentPreview(docId, docDef.name);
    onUploadComplete(docId, {
      docId,
      status: 'uploaded',
      fileName: isSample ? `${docId}_sample_id.svg` : `${docId}_camera_photo.jpg`,
      fileSize: isSample ? '340 KB' : '610 KB',
      previewUrl,
      uploadedAt: todayLabel,
      isSample: true,
    });
    onClose();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const sizeKb = Math.max(12, Math.round(file.size / 1024));
    const sizeLabel = sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        onUploadComplete(docId, {
          docId,
          status: 'uploaded',
          fileName: file.name,
          fileSize: sizeLabel,
          previewUrl: typeof reader.result === 'string' ? reader.result : undefined,
          uploadedAt: todayLabel,
          isSample: false,
        });
        onClose();
      };
      reader.readAsDataURL(file);
    } else {
      onUploadComplete(docId, {
        docId,
        status: 'uploaded',
        fileName: file.name,
        fileSize: sizeLabel,
        previewUrl: generateSampleDocumentPreview(docId, file.name),
        uploadedAt: todayLabel,
        isSample: false,
      });
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-sheet-title"
      className="absolute inset-0 z-50 bg-slate-900/60 flex items-end justify-center"
    >
      <div className="w-full bg-[#FFFFFF] rounded-t-3xl border-t border-slate-300 p-5 pb-6 max-h-[88%] overflow-y-auto shadow-2xl">
        <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" aria-hidden="true" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] font-semibold text-[#0B2545]">{t.documents.sheetTitle}</p>
            <h2 id="upload-sheet-title" className="text-[20px] font-bold text-[#111827] mt-0.5">
              {docDef.name}
            </h2>
            <p className="text-[15px] text-slate-700 mt-1 leading-snug">
              {t.documents.sheetSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.topBar.close}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 text-[#111827] hover:bg-slate-100 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={() => handleSimulatedCapture(false)}
            className="w-full min-h-[64px] p-4 rounded-2xl bg-[#0B2545] text-white flex items-center gap-3.5 text-left hover:bg-[#133863] transition-colors"
          >
            <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Camera className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[17px] font-bold leading-snug">
                {t.documents.takePhotoBtn}
              </span>
              <span className="block text-[14px] text-slate-200 leading-snug mt-0.5">
                {t.documents.takePhotoDesc}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full min-h-[64px] p-4 rounded-2xl bg-[#FFFFFF] border-2 border-slate-300 text-[#111827] flex items-center gap-3.5 text-left hover:bg-slate-50 transition-colors"
          >
            <span className="w-11 h-11 rounded-xl bg-slate-100 text-[#0B2545] flex items-center justify-center shrink-0">
              <FolderOpen className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[17px] font-bold leading-snug">
                {t.documents.chooseFileBtn}
              </span>
              <span className="block text-[14px] text-slate-600 leading-snug mt-0.5">
                {t.documents.chooseFileDesc}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSimulatedCapture(true)}
            className="w-full min-h-[64px] p-4 rounded-2xl bg-[#FAFAF7] border border-slate-300 text-[#111827] flex items-center gap-3.5 text-left hover:bg-slate-100 transition-colors"
          >
            <span className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#0F5132] flex items-center justify-center shrink-0">
              <FileCheck className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[17px] font-bold leading-snug">
                {t.documents.useSampleBtn}
              </span>
              <span className="block text-[14px] text-slate-600 leading-snug mt-0.5">
                {t.documents.useSampleDesc}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
