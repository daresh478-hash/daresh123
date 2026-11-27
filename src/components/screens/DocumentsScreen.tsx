import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { SCHEMES } from '../../data/schemes';
import { TranslationBundle } from '../../data/translations';
import { DocumentId, UploadedDocument } from '../../types/jansahay';

interface DocumentsScreenProps {
  t: TranslationBundle;
  largeText: boolean;
  selectedSchemeId: string;
  documentsMap: Record<DocumentId, UploadedDocument>;
  onSelectScheme: (schemeId: string) => void;
  onOpenUploadSheet: (docId: DocumentId) => void;
  onRemoveDocument: (docId: DocumentId) => void;
  onSubmitApplication: () => void;
}

export function DocumentsScreen({
  t,
  largeText,
  selectedSchemeId,
  documentsMap,
  onSelectScheme,
  onOpenUploadSheet,
  onRemoveDocument,
  onSubmitApplication,
}: DocumentsScreenProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const scheme = SCHEMES.find((s) => s.id === selectedSchemeId) ?? SCHEMES[0];
  const schemeCopy = t.schemes[scheme.id];
  const requiredDocs = scheme.requiredDocs;

  const uploadedCount = requiredDocs.filter(
    (id) => documentsMap[id]?.status === 'uploaded'
  ).length;
  const allUploaded = uploadedCount === requiredDocs.length;
  const progressPct = Math.round((uploadedCount / requiredDocs.length) * 100);

  const titleSize = largeText ? 'text-[23px]' : 'text-[20px]';
  const bodySize = largeText ? 'text-[17px]' : 'text-[15px]';

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Selected Scheme Header + Switcher */}
      <section className="bg-[#FFFFFF] border border-slate-300 rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-slate-600">
          <span>{t.documents.selectedSchemeLabel}</span>
          <span className="font-mono-tabular font-bold text-[#0F5132]">
            {scheme.benefitAmount}
          </span>
        </div>

        <h1 className={`${titleSize} font-bold text-[#111827] leading-snug`}>
          {schemeCopy.name}
        </h1>

        <div className="pt-1">
          <label
            htmlFor="scheme-switcher-select"
            className="block text-[13px] font-semibold text-slate-600 mb-1"
          >
            {t.documents.switchSchemeLabel}
          </label>
          <select
            id="scheme-switcher-select"
            value={scheme.id}
            onChange={(e) => {
              setConfirmOpen(false);
              onSelectScheme(e.target.value);
            }}
            className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 bg-[#FAFAF7] text-[15px] font-semibold text-[#111827]"
          >
            {SCHEMES.map((s) => (
              <option key={s.id} value={s.id}>
                {t.schemes[s.id].name} ({s.benefitAmount})
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="space-y-2">
        <div className="flex items-center justify-between text-[14px] font-bold text-[#111827]">
          <span>{t.documents.progressLabel(uploadedCount, requiredDocs.length)}</span>
          <span className="font-mono-tabular text-[#0B2545]">{progressPct}%</span>
        </div>
        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-200 ${
              allUploaded ? 'bg-[#0F5132]' : 'bg-[#0B2545]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {allUploaded ? (
          <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#0F5132] text-[#0F5132] text-[14px] font-semibold flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.documents.allReadyBanner}</span>
          </div>
        ) : null}
      </section>

      {/* Checklist Rows */}
      <section className="space-y-3">
        {requiredDocs.map((docId) => {
          const item = documentsMap[docId] ?? { docId, status: 'pending' as const };
          const def = t.documents.docDefs[docId];
          const isUploaded = item.status === 'uploaded';
          const isAttention = item.status === 'action_required';

          return (
            <div
              key={docId}
              className={`rounded-2xl border-2 p-4 space-y-3 transition-colors ${
                isUploaded
                  ? 'bg-[#FFFFFF] border-[#0F5132]'
                  : isAttention
                    ? 'bg-[#FFF7ED] border-[#C2410C]'
                    : 'bg-[#FFFFFF] border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {isUploaded ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#0F5132] shrink-0"
                        aria-hidden="true"
                      />
                    ) : isAttention ? (
                      <AlertTriangle
                        className="w-5 h-5 text-[#C2410C] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
                    )}
                    <span
                      className={`text-[13px] font-bold ${
                        isUploaded
                          ? 'text-[#0F5132]'
                          : isAttention
                            ? 'text-[#C2410C]'
                            : 'text-slate-600'
                      }`}
                    >
                      {t.documents.statusLabels[item.status]}
                    </span>
                  </div>

                  <h2 className="text-[18px] font-bold text-[#111827] mt-1 leading-snug">
                    {def.name}
                  </h2>
                  <p className={`${bodySize} text-slate-600 mt-0.5 leading-snug`}>{def.hint}</p>
                </div>
              </div>

              {isUploaded ? (
                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    {item.previewUrl ? (
                      <img
                        src={item.previewUrl}
                        alt={def.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-14 object-cover rounded-lg border border-slate-300 bg-slate-100 shrink-0"
                      />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-semibold text-[#111827] truncate">
                        {item.fileName}
                      </div>
                      <div className="text-[13px] text-slate-600 font-mono-tabular">
                        {item.fileSize} · {item.uploadedAt}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenUploadSheet(docId)}
                      className="min-h-[46px] px-3 rounded-xl border border-slate-300 bg-[#FAFAF7] text-[#0B2545] text-[14px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-100"
                    >
                      <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.documents.tapToReplace}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveDocument(docId)}
                      className="min-h-[46px] px-3 rounded-xl border border-slate-300 bg-[#FFFFFF] text-[#9A3412] text-[14px] font-bold flex items-center justify-center gap-1.5 hover:bg-orange-50"
                    >
                      <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.documents.removeBtn}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenUploadSheet(docId)}
                  className="w-full min-h-[52px] px-4 py-2.5 rounded-xl bg-[#F1F5F9] border border-slate-300 text-[#0B2545] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
                >
                  <Upload className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.documents.tapToUpload}</span>
                </button>
              )}
            </div>
          );
        })}
      </section>

      {/* Review & Submit Section */}
      <section className="pt-2 space-y-2.5">
        {!allUploaded ? (
          <p className="text-[14px] text-slate-600 text-center">
            {t.documents.submitDisabledHint}
          </p>
        ) : null}

        {confirmOpen && allUploaded ? (
          <div className="bg-[#FFFFFF] border-2 border-[#0B2545] rounded-2xl p-4 space-y-3">
            <h2 className="text-[18px] font-bold text-[#111827]">{t.documents.confirmTitle}</h2>
            <p className={`${bodySize} text-slate-700 leading-relaxed`}>
              {t.documents.confirmText(schemeCopy.name, requiredDocs.length)}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-[52px] px-3 rounded-xl border border-slate-300 bg-white text-[#111827] text-[15px] font-bold hover:bg-slate-50"
              >
                {t.documents.cancelBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onSubmitApplication();
                }}
                className="min-h-[52px] px-3 rounded-xl bg-[#0F5132] text-white text-[15px] font-bold hover:bg-[#0B3D26]"
              >
                {t.documents.confirmSubmitBtn}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={!allUploaded}
            onClick={() => setConfirmOpen(true)}
            className={`w-full min-h-[56px] px-5 py-3.5 rounded-xl text-[17px] font-bold flex items-center justify-center transition-colors ${
              allUploaded
                ? 'bg-[#0B2545] text-white hover:bg-[#133863]'
                : 'bg-slate-300 text-slate-600 cursor-not-allowed'
            }`}
          >
            {t.documents.submitBtn}
          </button>
        )}
      </section>
    </div>
  );
}
