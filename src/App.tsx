import { useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { DesktopCompanion } from './components/DesktopCompanion';
import { DocumentUploadSheet } from './components/DocumentUploadSheet';
import { LanguageModal } from './components/LanguageModal';
import { MobileTopBar } from './components/MobileTopBar';
import { DocumentsScreen } from './components/screens/DocumentsScreen';
import { EligibilityScreen } from './components/screens/EligibilityScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { StatusScreen } from './components/screens/StatusScreen';
import {
  createEmptyDocumentMap,
  createInitialSeededApplications,
  evaluateEligibility,
  SCHEMES,
} from './data/schemes';
import { TRANSLATIONS } from './data/translations';
import {
  ApplicationRecord,
  DocumentId,
  EligibilityAnswers,
  Language,
  SchemeCategory,
  ScreenId,
  UploadedDocument,
} from './types/jansahay';
import { speakText, stopSpeaking } from './utils/speech';

const STORAGE_KEY = 'jansahay_app_state_v1';

interface PersistedState {
  language: Language;
  largeText: boolean;
  answers: EligibilityAnswers;
  eligibilityStep: number;
  selectedSchemeId: string;
  documentsByScheme: Record<string, Record<DocumentId, UploadedDocument>>;
  applications: ApplicationRecord[];
  selectedReferenceId: string;
}

function getDefaultState(): PersistedState {
  const initialApps = createInitialSeededApplications();
  return {
    language: 'hi',
    largeText: false,
    answers: {},
    eligibilityStep: 0,
    selectedSchemeId: 'pm_kisan',
    documentsByScheme: {
      pm_kisan: createEmptyDocumentMap(SCHEMES[0].requiredDocs) as Record<
        DocumentId,
        UploadedDocument
      >,
    },
    applications: initialApps,
    selectedReferenceId: initialApps[0].referenceId,
  };
}

function loadInitialState(): PersistedState {
  if (typeof window === 'undefined') return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const fallback = getDefaultState();
    return {
      language: parsed.language ?? fallback.language,
      largeText: Boolean(parsed.largeText),
      answers: parsed.answers ?? fallback.answers,
      eligibilityStep:
        typeof parsed.eligibilityStep === 'number' ? parsed.eligibilityStep : 0,
      selectedSchemeId: parsed.selectedSchemeId ?? fallback.selectedSchemeId,
      documentsByScheme: parsed.documentsByScheme ?? fallback.documentsByScheme,
      applications:
        Array.isArray(parsed.applications) && parsed.applications.length > 0
          ? parsed.applications
          : fallback.applications,
      selectedReferenceId:
        parsed.selectedReferenceId ??
        (Array.isArray(parsed.applications) && parsed.applications[0]
          ? parsed.applications[0].referenceId
          : fallback.selectedReferenceId),
    };
  } catch {
    return getDefaultState();
  }
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());

  const [language, setLanguage] = useState<Language>(initial.language);
  const [largeText, setLargeText] = useState<boolean>(initial.largeText);
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [answers, setAnswers] = useState<EligibilityAnswers>(initial.answers);
  const [eligibilityStep, setEligibilityStep] = useState<number>(initial.eligibilityStep);
  const [categoryFilter, setCategoryFilter] = useState<SchemeCategory>('all');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(initial.selectedSchemeId);
  const [documentsByScheme, setDocumentsByScheme] = useState<
    Record<string, Record<DocumentId, UploadedDocument>>
  >(initial.documentsByScheme);
  const [applications, setApplications] = useState<ApplicationRecord[]>(initial.applications);
  const [selectedReferenceId, setSelectedReferenceId] = useState<string>(
    initial.selectedReferenceId
  );

  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [uploadTarget, setUploadTarget] = useState<{
    docId: DocumentId;
    mode: 'draft' | 'reupload';
    referenceId?: string;
  } | null>(null);
  const [statusBanner, setStatusBanner] = useState<'submitted' | 'reuploaded' | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  const t = TRANSLATIONS[language];

  // Persist key user state to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        language,
        largeText,
        answers,
        eligibilityStep,
        selectedSchemeId,
        documentsByScheme,
        applications,
        selectedReferenceId,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [
    language,
    largeText,
    answers,
    eligibilityStep,
    selectedSchemeId,
    documentsByScheme,
    applications,
    selectedReferenceId,
  ]);

  // Stop speech when navigating or changing language
  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: 0 });
    }
  }, [activeScreen, eligibilityStep, language]);

  const activeScheme = SCHEMES.find((s) => s.id === selectedSchemeId) ?? SCHEMES[0];
  const currentDraftDocs: Record<DocumentId, UploadedDocument> = {
    ...(createEmptyDocumentMap(activeScheme.requiredDocs) as Record<
      DocumentId,
      UploadedDocument
    >),
    ...(documentsByScheme[activeScheme.id] ?? {}),
  };

  const attentionCount = applications.filter(
    (a) => a.overallStatus === 'action_required'
  ).length;

  const answeredCount = (
    ['ageGroup', 'occupation', 'incomeBand', 'region'] as (keyof EligibilityAnswers)[]
  ).filter((k) => Boolean(answers[k])).length;

  const getSpeakableTextForCurrentScreen = (): string => {
    if (activeScreen === 'home') {
      return t.home.speakSummary;
    }
    if (activeScreen === 'eligibility') {
      if (eligibilityStep >= 4) {
        const count = evaluateEligibility(answers).length;
        return t.eligibility.speakResultsSummary(count);
      }
      const qKeys = ['ageGroup', 'occupation', 'incomeBand', 'region'] as const;
      const q = t.eligibility.questions[qKeys[eligibilityStep]];
      return `${q.title}. ${q.helper}`;
    }
    if (activeScreen === 'documents') {
      const done = activeScheme.requiredDocs.filter(
        (id) => currentDraftDocs[id]?.status === 'uploaded'
      ).length;
      return t.documents.speakSummary(
        t.schemes[activeScheme.id].name,
        done,
        activeScheme.requiredDocs.length
      );
    }
    const app =
      applications.find((a) => a.referenceId === selectedReferenceId) ?? applications[0];
    if (!app) return t.status.screenTitle;
    return t.status.speakSummary(
      t.schemes[app.schemeId]?.name ?? app.schemeId,
      t.status.overallLabels[app.overallStatus]
    );
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const text = getSpeakableTextForCurrentScreen();
    setIsSpeaking(true);
    const started = speakText(text, language, () => setIsSpeaking(false));
    if (!started) {
      setIsSpeaking(false);
    }
  };

  const handleBack = () => {
    if (activeScreen === 'eligibility') {
      if (eligibilityStep > 0) {
        setEligibilityStep((s) => s - 1);
      } else {
        setActiveScreen('home');
      }
      return;
    }
    if (activeScreen === 'documents') {
      setActiveScreen('eligibility');
      setEligibilityStep(4);
      return;
    }
    if (activeScreen === 'status') {
      setActiveScreen('home');
    }
  };

  const handleUploadComplete = (docId: DocumentId, payload: UploadedDocument) => {
    if (!uploadTarget) return;

    if (uploadTarget.mode === 'draft') {
      setDocumentsByScheme((prev) => ({
        ...prev,
        [activeScheme.id]: {
          ...(prev[activeScheme.id] ?? {}),
          [docId]: payload,
        },
      }));
    } else if (uploadTarget.mode === 'reupload' && uploadTarget.referenceId) {
      setApplications((prev) =>
        prev.map((app) => {
          if (app.referenceId !== uploadTarget.referenceId) return app;
          return {
            ...app,
            overallStatus: 'in_review',
            flaggedDocId: undefined,
            documents: {
              ...app.documents,
              [docId]: payload,
            },
            milestones: app.milestones.map((ms) => {
              if (ms.stageKey === 'doc_check') {
                return { ...ms, state: 'completed', dateLabel: '27 Nov 2026' };
              }
              if (ms.stageKey === 'officer_review') {
                return { ...ms, state: 'active', dateLabel: '27 Nov 2026' };
              }
              return ms;
            }),
          };
        })
      );
      setStatusBanner('reuploaded');
    }
    setUploadTarget(null);
  };

  const handleRemoveDraftDoc = (docId: DocumentId) => {
    setDocumentsByScheme((prev) => ({
      ...prev,
      [activeScheme.id]: {
        ...(prev[activeScheme.id] ?? {}),
        [docId]: { docId, status: 'pending' },
      },
    }));
  };

  const handleSubmitApplication = () => {
    const randomDigits = Math.floor(10000 + Math.random() * 89999);
    const refId = `JS-2026-${randomDigits}`;
    const newApp: ApplicationRecord = {
      referenceId: refId,
      schemeId: activeScheme.id,
      submittedAt: '27 Nov 2026',
      overallStatus: 'in_review',
      documents: { ...currentDraftDocs },
      milestones: [
        { stageKey: 'submitted', state: 'completed', dateLabel: '27 Nov 2026' },
        { stageKey: 'doc_check', state: 'completed', dateLabel: '27 Nov 2026' },
        { stageKey: 'officer_review', state: 'active' },
        { stageKey: 'disbursal', state: 'upcoming' },
      ],
    };

    setApplications((prev) => [newApp, ...prev]);
    setSelectedReferenceId(refId);
    // Reset draft for that scheme
    setDocumentsByScheme((prev) => ({
      ...prev,
      [activeScheme.id]: createEmptyDocumentMap(activeScheme.requiredDocs) as Record<
        DocumentId,
        UploadedDocument
      >,
    }));
    setStatusBanner('submitted');
    setActiveScreen('status');
  };

  const handleResetDemo = () => {
    stopSpeaking();
    setIsSpeaking(false);
    const fresh = getDefaultState();
    setLanguage(fresh.language);
    setLargeText(fresh.largeText);
    setAnswers(fresh.answers);
    setEligibilityStep(fresh.eligibilityStep);
    setCategoryFilter('all');
    setSelectedSchemeId(fresh.selectedSchemeId);
    setDocumentsByScheme(fresh.documentsByScheme);
    setApplications(fresh.applications);
    setSelectedReferenceId(fresh.selectedReferenceId);
    setStatusBanner(null);
    setActiveScreen('home');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const topBarTitle =
    activeScreen === 'home'
      ? t.appName
      : activeScreen === 'eligibility'
        ? t.eligibility.screenTitle
        : activeScreen === 'documents'
          ? t.documents.screenTitle
          : t.status.screenTitle;

  const handleJumpFromCompanion = (screen: ScreenId) => {
    if (screen === 'eligibility' && eligibilityStep < 0) {
      setEligibilityStep(0);
    }
    setActiveScreen(screen);
  };

  return (
    <div className="min-h-dvh bg-[#FAFAF7] lg:bg-[#0F172A] flex items-center justify-center lg:py-8 lg:px-6">
      <div className="w-full lg:max-w-5xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10">
        {/* Mobile App Viewport (Edge-to-edge on mobile, 390x844 phone frame on desktop) */}
        <div className="w-full min-h-dvh lg:min-h-0 lg:w-[390px] lg:h-[844px] bg-[#FAFAF7] lg:rounded-[42px] lg:border-[10px] lg:border-slate-800 lg:shadow-2xl relative flex flex-col overflow-hidden shrink-0">
          {/* Desktop phone speaker notch */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-center h-6 bg-[#FFFFFF] border-b border-slate-100 shrink-0"
          >
            <div className="w-20 h-1.5 rounded-full bg-slate-300" />
          </div>

          <MobileTopBar
            t={t}
            language={language}
            title={topBarTitle}
            showBack={activeScreen !== 'home'}
            isSpeaking={isSpeaking}
            onBack={handleBack}
            onOpenLanguageModal={() => setLanguageModalOpen(true)}
            onToggleSpeak={handleToggleSpeak}
          />

          <main
            ref={scrollAreaRef}
            className="flex-1 overflow-y-auto mobile-scroll bg-[#FAFAF7]"
          >
            {activeScreen === 'home' ? (
              <HomeScreen
                t={t}
                language={language}
                largeText={largeText}
                activeAppCount={applications.length}
                attentionAppCount={attentionCount}
                onSelectLanguage={setLanguage}
                onToggleLargeText={setLargeText}
                onStartEligibility={() => {
                  setEligibilityStep(0);
                  setCategoryFilter('all');
                  setActiveScreen('eligibility');
                }}
                onBrowseCategory={(cat) => {
                  setCategoryFilter(cat);
                  setEligibilityStep(4);
                  setActiveScreen('eligibility');
                }}
                onOpenStatus={() => {
                  setStatusBanner(null);
                  setActiveScreen('status');
                }}
              />
            ) : null}

            {activeScreen === 'eligibility' ? (
              <EligibilityScreen
                t={t}
                largeText={largeText}
                step={eligibilityStep}
                answers={answers}
                activeCategoryFilter={categoryFilter}
                onUpdateAnswer={(key, value) =>
                  setAnswers((prev) => ({ ...prev, [key]: value }))
                }
                onChangeStep={(nextStep) => {
                  if (nextStep < 0) {
                    setActiveScreen('home');
                  } else {
                    setEligibilityStep(nextStep);
                  }
                }}
                onChangeFilter={setCategoryFilter}
                onApplyScheme={(schemeId) => {
                  setSelectedSchemeId(schemeId);
                  setActiveScreen('documents');
                }}
              />
            ) : null}

            {activeScreen === 'documents' ? (
              <DocumentsScreen
                t={t}
                largeText={largeText}
                selectedSchemeId={activeScheme.id}
                documentsMap={currentDraftDocs}
                onSelectScheme={setSelectedSchemeId}
                onOpenUploadSheet={(docId) =>
                  setUploadTarget({ docId, mode: 'draft' })
                }
                onRemoveDocument={handleRemoveDraftDoc}
                onSubmitApplication={handleSubmitApplication}
              />
            ) : null}

            {activeScreen === 'status' ? (
              <StatusScreen
                t={t}
                largeText={largeText}
                applications={applications}
                selectedReferenceId={selectedReferenceId}
                bannerType={statusBanner}
                onSelectApplication={(refId) => {
                  setSelectedReferenceId(refId);
                  setStatusBanner(null);
                }}
                onReuploadFlaggedDoc={(refId, docId) =>
                  setUploadTarget({ docId, mode: 'reupload', referenceId: refId })
                }
                onDismissBanner={() => setStatusBanner(null)}
              />
            ) : null}
          </main>

          <BottomNav
            t={t}
            activeScreen={activeScreen}
            attentionCount={attentionCount}
            onNavigate={(screen) => {
              if (screen === 'eligibility' && eligibilityStep > 4) {
                setEligibilityStep(0);
              }
              setActiveScreen(screen);
            }}
          />

          <LanguageModal
            isOpen={languageModalOpen}
            t={t}
            currentLanguage={language}
            onSelectLanguage={setLanguage}
            onClose={() => setLanguageModalOpen(false)}
          />

          <DocumentUploadSheet
            docId={uploadTarget?.docId ?? null}
            t={t}
            onUploadComplete={handleUploadComplete}
            onClose={() => setUploadTarget(null)}
          />
        </div>

        {/* Desktop Companion Panel */}
        <DesktopCompanion
          t={t}
          language={language}
          activeScreen={activeScreen}
          largeText={largeText}
          isSpeaking={isSpeaking}
          answeredCount={answeredCount}
          selectedSchemeId={activeScheme.id}
          applicationsCount={applications.length}
          attentionCount={attentionCount}
          onJumpScreen={handleJumpFromCompanion}
          onToggleLargeText={setLargeText}
          onToggleSpeak={handleToggleSpeak}
          onResetDemo={handleResetDemo}
        />
      </div>
    </div>
  );
}
