import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Phone,
  Upload,
  X,
} from 'lucide-react';
import { TranslationBundle } from '../../data/translations';
import { ApplicationRecord, DocumentId } from '../../types/jansahay';

interface StatusScreenProps {
  t: TranslationBundle;
  largeText: boolean;
  applications: ApplicationRecord[];
  selectedReferenceId: string;
  bannerType: 'submitted' | 'reuploaded' | null;
  onSelectApplication: (refId: string) => void;
  onReuploadFlaggedDoc: (refId: string, docId: DocumentId) => void;
  onDismissBanner: () => void;
}

export function StatusScreen({
  t,
  largeText,
  applications,
  selectedReferenceId,
  bannerType,
  onSelectApplication,
  onReuploadFlaggedDoc,
  onDismissBanner,
}: StatusScreenProps) {
  const [showHelplineModal, setShowHelplineModal] = useState(false);
  const [receiptSaved, setReceiptSaved] = useState(false);

  const activeApp =
    applications.find((a) => a.referenceId === selectedReferenceId) ?? applications[0];

  if (!activeApp) return null;

  const schemeName = t.schemes[activeApp.schemeId]?.name ?? activeApp.schemeId;
  const titleSize = largeText ? 'text-[23px]' : 'text-[20px]';
  const bodySize = largeText ? 'text-[17px]' : 'text-[15px]';

  const handleDownloadReceipt = () => {
    const content = [
      `JanSahay Application Receipt`,
      `============================`,
      `Reference ID: ${activeApp.referenceId}`,
      `Scheme: ${schemeName}`,
      `Submitted: ${activeApp.submittedAt}`,
      `Current Status: ${t.status.overallLabels[activeApp.overallStatus]}`,
      `Helpline: 1800-11-0001`,
    ].join('\n');

    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeApp.referenceId}_receipt.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback silent
    }

    setReceiptSaved(true);
    setTimeout(() => setReceiptSaved(false), 4000);
  };

  return (
    <div className="p-4 pb-6 space-y-4">
      <div>
        <h1 className={`${titleSize} font-bold text-[#111827] leading-tight`}>
          {t.status.screenTitle}
        </h1>
        <p className={`${bodySize} text-slate-700 mt-0.5`}>{t.status.subtitle}</p>
      </div>

      {/* Confirmation Banner */}
      {bannerType ? (
        <div
          role="status"
          className="p-3.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#0F5132] text-[#0F5132] flex items-start justify-between gap-2"
        >
          <div className="flex items-start gap-2.5 text-[14px] font-bold leading-snug">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {bannerType === 'submitted'
                ? t.status.justSubmittedBanner
                : t.status.reuploadSuccessBanner}
            </span>
          </div>
          <button
            type="button"
            onClick={onDismissBanner}
            aria-label={t.topBar.close}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-emerald-100 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {/* Tracked Applications Selector */}
      <section aria-label={t.status.allApplicationsTitle} className="space-y-2">
        <h2 className="text-[14px] font-bold text-slate-700">{t.status.allApplicationsTitle}</h2>
        <div className="space-y-2">
          {applications.map((app) => {
            const isSelected = app.referenceId === activeApp.referenceId;
            const appSchemeName = t.schemes[app.schemeId]?.name ?? app.schemeId;
            const isAttention = app.overallStatus === 'action_required';

            return (
              <button
                key={app.referenceId}
                type="button"
                onClick={() => onSelectApplication(app.referenceId)}
                className={`w-full min-h-[60px] p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  isSelected
                    ? 'border-[#0B2545] bg-[#EFF6FF]'
                    : 'border-slate-300 bg-[#FFFFFF] hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[16px] font-bold text-[#111827] truncate">
                    {appSchemeName}
                  </div>
                  <div className="text-[13px] text-slate-600 flex items-center gap-1.5 mt-0.5 font-mono-tabular">
                    <span>{app.referenceId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{app.submittedAt}</span>
                  </div>
                </div>

                <span
                  className={`text-[13px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 ${
                    isAttention
                      ? 'text-[#C2410C]'
                      : app.overallStatus === 'approved'
                        ? 'text-[#0F5132]'
                        : 'text-[#0B2545]'
                  }`}
                >
                  {isAttention ? (
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{t.status.overallLabels[app.overallStatus]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Application Detail Card */}
      <section className="bg-[#FFFFFF] border border-slate-300 rounded-2xl p-4 space-y-4">
        <div className="space-y-1 border-b border-slate-200 pb-3">
          <div className="flex items-center justify-between gap-2 text-[13px] text-slate-600">
            <span>
              {t.status.refLabel}:{' '}
              <strong className="font-mono-tabular text-[#111827]">{activeApp.referenceId}</strong>
            </span>
            <span className="font-mono-tabular">{activeApp.submittedAt}</span>
          </div>
          <h2 className="text-[19px] font-bold text-[#111827] leading-snug">{schemeName}</h2>
          <div
            className={`text-[15px] font-bold flex items-center gap-1.5 pt-0.5 ${
              activeApp.overallStatus === 'action_required'
                ? 'text-[#C2410C]'
                : 'text-[#0F5132]'
            }`}
          >
            {activeApp.overallStatus === 'action_required' ? (
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{t.status.overallLabels[activeApp.overallStatus]}</span>
          </div>
        </div>

        {/* Needs Attention Resolution Card */}
        {activeApp.overallStatus === 'action_required' && activeApp.flaggedDocId ? (
          <div className="p-4 rounded-2xl bg-[#FFF7ED] border-2 border-[#C2410C] space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-[16px] font-bold text-[#9A3412]">
                  {t.status.attentionTitle}
                </h3>
                <p className="text-[14px] text-[#111827] mt-1 leading-snug">
                  {t.status.attentionDesc(
                    t.documents.docDefs[activeApp.flaggedDocId].name
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onReuploadFlaggedDoc(activeApp.referenceId, activeApp.flaggedDocId!)
              }
              className="w-full min-h-[52px] px-4 rounded-xl bg-[#C2410C] text-white text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-[#9A3412] transition-colors"
            >
              <Upload className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.status.reuploadBtn}</span>
            </button>
          </div>
        ) : null}

        {/* 4-Stage Chronological Timeline */}
        <div className="space-y-3">
          <h3 className="text-[15px] font-bold text-[#111827]">{t.status.timelineTitle}</h3>

          <ol className="space-y-4">
            {activeApp.milestones.map((ms, idx) => {
              const isLast = idx === activeApp.milestones.length - 1;
              const isCompleted = ms.state === 'completed';
              const isActive = ms.state === 'active';
              const isAttention = ms.state === 'attention';

              let title = '';
              let desc = '';
              if (ms.stageKey === 'submitted') {
                title = t.status.milestones.submitted.title;
                desc = t.status.milestones.submitted.desc;
              } else if (ms.stageKey === 'doc_check') {
                title = t.status.milestones.doc_check.title;
                desc = isAttention
                  ? t.status.milestones.doc_check.descAttention
                  : t.status.milestones.doc_check.descOk;
              } else if (ms.stageKey === 'officer_review') {
                title = t.status.milestones.officer_review.title;
                desc = t.status.milestones.officer_review.desc;
              } else {
                title = t.status.milestones.disbursal.title;
                desc = t.status.milestones.disbursal.desc;
              }

              return (
                <li key={ms.stageKey} className="relative flex items-start gap-3">
                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[15px] top-8 bottom-[-18px] w-0.5 ${
                        isCompleted ? 'bg-[#0F5132]' : 'bg-slate-300'
                      }`}
                    />
                  ) : null}

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 border-2 ${
                      isCompleted
                        ? 'bg-[#0F5132] border-[#0F5132] text-white'
                        : isAttention
                          ? 'bg-[#C2410C] border-[#C2410C] text-white'
                          : isActive
                            ? 'bg-[#0B2545] border-[#0B2545] text-white'
                            : 'bg-[#FFFFFF] border-slate-300 text-slate-500'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    ) : isAttention ? (
                      <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-[15px] font-bold leading-snug ${
                          ms.state === 'upcoming' ? 'text-slate-600' : 'text-[#111827]'
                        }`}
                      >
                        {title}
                      </span>
                      <span className="text-[12px] font-mono-tabular text-slate-600 whitespace-nowrap shrink-0">
                        {ms.dateLabel || t.status.pendingDate}
                      </span>
                    </div>
                    <p className="text-[14px] text-slate-600 mt-0.5 leading-snug">{desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Receipt Saved Feedback */}
        {receiptSaved ? (
          <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#0F5132] text-[#0F5132] text-[13px] font-semibold text-center">
            {t.status.receiptDownloadedMsg}
          </div>
        ) : null}

        {/* Helpline & Receipt Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={() => setShowHelplineModal(true)}
            className="min-h-[50px] px-3 rounded-xl border border-slate-300 bg-[#FAFAF7] text-[#0B2545] text-[14px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-100"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.status.helplineBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadReceipt}
            className="min-h-[50px] px-3 rounded-xl border border-slate-300 bg-[#FFFFFF] text-[#111827] text-[14px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.status.receiptBtn}</span>
          </button>
        </div>
      </section>

      {/* In-Phone Helpline Sheet */}
      {showHelplineModal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="helpline-modal-title"
          className="absolute inset-0 z-50 bg-slate-900/60 flex items-end justify-center"
        >
          <div className="w-full bg-[#FFFFFF] rounded-t-3xl border-t border-slate-300 p-5 pb-6 shadow-2xl space-y-4">
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto" aria-hidden="true" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="helpline-modal-title" className="text-[19px] font-bold text-[#111827]">
                  {t.status.helplineModalTitle}
                </h2>
                <p className="font-mono-tabular text-[24px] font-bold text-[#0B2545] mt-1">
                  {t.status.helplineNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHelplineModal(false)}
                aria-label={t.topBar.close}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 text-[#111827] hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[15px] text-slate-700 leading-relaxed">{t.status.helplineHours}</p>
            <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-slate-300 text-[14px] text-[#111827]">
              {t.status.helplineTip}{' '}
              <strong className="font-mono-tabular">{activeApp.referenceId}</strong>
            </div>
            <button
              type="button"
              onClick={() => setShowHelplineModal(false)}
              className="w-full min-h-[52px] rounded-xl bg-[#0B2545] text-white text-[16px] font-bold"
            >
              {t.topBar.close}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
