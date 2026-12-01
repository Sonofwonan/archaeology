import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ArchaeologistProfile,
  DEFAULT_SITE_DATA,
  DispatchArticle,
  HistoryMilestone,
  IMAGES,
  MagazineFeature,
  SiteCMSData,
  UpcomingEvent,
} from '../data/instituteData';
import {
  isSupabaseConfigured,
  saveSiteContent,
  sanitizeImageUrl,
  supabase,
  uploadSiteImage,
} from '../lib/supabaseClient';

interface AdminPanelProps {
  siteData: SiteCMSData;
  onUpdateData: (next: SiteCMSData) => void;
  onExitAdmin: () => void;
}

type AdminTab =
  | 'hero'
  | 'archaeologists'
  | 'news'
  | 'magazine'
  | 'events'
  | 'sections'
  | 'publish';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  siteData,
  onUpdateData,
  onExitAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('hero');
  const [draft, setDraft] = useState<SiteCMSData>(siteData);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Supabase Auth state (only required when Supabase env vars are configured)
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  useEffect(() => {
    setDraft(siteData);
  }, [siteData]);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email || null);
      setAuthLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user?.email || null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const flashStatus = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleSupabaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setErrorMessage(null);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    if (error) {
      setErrorMessage(error.message);
      return;
    }
    setSessionEmail(data.user?.email || null);
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSessionEmail(null);
  };

  const handleImageUpload = async (
    file: File | undefined,
    onSuccess: (url: string) => void
  ) => {
    if (!file) return;
    setErrorMessage(null);
    const result = await uploadSiteImage(file);
    if (result.error) {
      setErrorMessage(result.error);
      return;
    }
    if (result.url) {
      onSuccess(result.url);
      flashStatus(
        isSupabaseConfigured
          ? 'Image uploaded to Supabase Storage.'
          : 'Image preview updated in local draft.'
      );
    }
  };

  const applyAndSave = async () => {
    setSaving(true);
    setErrorMessage(null);
    onUpdateData(draft);

    if (isSupabaseConfigured) {
      const res = await saveSiteContent(draft, sessionEmail || 'admin');
      setSaving(false);
      if (!res.ok) {
        setErrorMessage(res.error || 'Could not save to Supabase.');
        return;
      }
      flashStatus('Saved and published live to Supabase for all visitors.');
    } else {
      setSaving(false);
      flashStatus(
        'Applied to live preview. Connect Supabase or export JSON to make permanent across deployments.'
      );
    }
  };

  const handleExportJson = () => {
    onUpdateData(draft);
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-content.json';
    a.click();
    URL.revokeObjectURL(url);
    flashStatus('Exported site-content.json.');
  };

  const handleResetDefaults = () => {
    setDraft(DEFAULT_SITE_DATA);
    onUpdateData(DEFAULT_SITE_DATA);
    flashStatus('Draft reset to default content.');
  };

  if (isSupabaseConfigured && authLoading) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center p-6">
        <p className="text-sm text-neutral-600">Checking administrator session…</p>
      </div>
    );
  }

  if (isSupabaseConfigured && !sessionEmail) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-neutral-300 p-7 space-y-5 shadow-lg">
          <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                Private CMS Access
              </p>
              <h1 className="font-serif text-2xl font-semibold text-[#00447C]">
                Administrator Sign In
              </h1>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs font-bold text-neutral-600 hover:text-[#00447C]"
            >
              ← Public Site
            </button>
          </div>

          {errorMessage && (
            <p className="p-3 bg-red-50 border border-red-200 text-xs text-red-700">
              {errorMessage}
            </p>
          )}

          <form onSubmit={handleSupabaseLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-neutral-700 mb-1">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#00447C]"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold text-neutral-700 mb-1">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#00447C]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
            >
              Sign In to Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'hero', label: 'Hero & Images' },
    { id: 'archaeologists', label: 'Archaeologists & History' },
    { id: 'news', label: 'News & Reports' },
    { id: 'magazine', label: 'Magazine & Journal' },
    { id: 'events', label: 'Events & Field School' },
    { id: 'sections', label: 'Pages & Contact' },
    { id: 'publish', label: 'Save & Export' },
  ];

  const addArchaeologist = () => {
    const next: ArchaeologistProfile = {
      id: `arch-${Date.now()}`,
      name: 'New Archaeologist Name',
      eraCategory: 'Contemporary Director',
      datesOrRole: 'Field Director',
      affiliation: 'Research University / Institute',
      region: 'Mediterranean',
      landmarkProject: 'Excavation Project Title',
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Archaeological site documentation',
      summary: 'Concise overview of archaeological specialization and field leadership.',
      historicalSignificance: 'Why this scholar or excavation changed regional understanding.',
      projectHistory: ['2024–2026: Field excavation season and artifact analysis.'],
      keyPublications: ['Field Report Monograph (2026)'],
    };
    setDraft({ ...draft, archaeologists: [next, ...draft.archaeologists] });
  };

  const addHistoryMilestone = () => {
    const next: HistoryMilestone = {
      id: `hist-${Date.now()}`,
      year: '2027',
      title: 'New Historical Milestone',
      description: 'Describe the methodological, institutional, or excavation milestone.',
    };
    setDraft({ ...draft, historyTimeline: [...draft.historyTimeline, next] });
  };

  const addDispatch = () => {
    const next: DispatchArticle = {
      id: `news-${Date.now()}`,
      sectionLabel: 'Field Report',
      date: 'November 26, 2026',
      region: 'Mediterranean',
      siteName: 'Excavation Site',
      director: 'Field Director',
      title: 'New Excavation Dispatch Title',
      author: 'Editorial Desk',
      affiliation: 'Archaeological Institute of North America',
      excerpt: 'Brief two-sentence summary shown on the homepage news panel.',
      keyFindings: ['Primary stratigraphic or artifact finding'],
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Excavation artifact documentation',
      figureCaption: 'Field photograph caption.',
      paragraphs: ['Full dispatch text paragraph.'],
      citation: 'Archaeological Institute of North America. Field Report, 2026.',
    };
    setDraft({ ...draft, dispatches: [next, ...draft.dispatches] });
  };

  const addMagazineFeature = () => {
    const next: MagazineFeature = {
      id: `mag-${Date.now()}`,
      department: 'Feature',
      pageRange: 'pp. 52–57',
      title: 'New Magazine Feature Title',
      byline: 'By Staff Writer',
      summary: 'Concise lead summary for this magazine story.',
      body: ['Full feature narrative paragraph.'],
    };
    setDraft({
      ...draft,
      magazineIssue: {
        ...draft.magazineIssue,
        features: [...draft.magazineIssue.features, next],
      },
    });
  };

  const addEvent = () => {
    const next: UpcomingEvent = {
      id: `ev-${Date.now()}`,
      date: 'February 10, 2027',
      time: '7:00 PM EST',
      type: 'Lecture',
      title: 'New Public Lecture Title',
      speaker: 'Dr. Speaker Name',
      speakerBio: 'Specialist in regional excavation.',
      speakerAffiliation: 'Partner University',
      location: 'Auditorium & Online',
      cityLabel: 'Boston, MA',
      abstract: 'Lecture abstract describing excavated evidence.',
      recommendedReading: 'Recommended monograph or article.',
    };
    setDraft({ ...draft, events: [...draft.events, next] });
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#1F1F1F]">
      {/* Top Admin Control Bar */}
      <header className="sticky top-0 z-40 bg-[#00315B] text-white border-b border-white/15">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Public Site</span>
            </button>
            <div>
              <h1 className="font-serif text-lg sm:text-xl leading-tight">
                Institute CMS &amp; Content Manager
              </h1>
              <p className="text-[11px] text-neutral-300">
                {isSupabaseConfigured
                  ? `Connected to Supabase (${sessionEmail})`
                  : 'Local Preview Mode — connect VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY for live cloud saving'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={applyAndSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] hover:bg-[#A63815] text-white transition-colors disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{saving ? 'Saving…' : isSupabaseConfigured ? 'Publish Live' : 'Apply Preview'}</span>
            </button>
            {sessionEmail && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-white/30 hover:bg-white/10"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="bg-[#00447C] border-t border-white/10 overflow-x-auto">
          <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-[#00447C]'
                    : 'text-neutral-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
        {statusMessage && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-sm text-emerald-900 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="p-3.5 bg-red-50 border border-red-300 text-sm text-red-800">
            {errorMessage}
          </div>
        )}

        {/* TAB 1: HERO SPOTLIGHTS & IMAGES */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl text-[#00447C]">
              Hero Spotlights &amp; Featured Images
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {draft.spotlights.map((item, idx) => (
                <div key={item.id} className="bg-white border border-neutral-200 p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                      Spotlight #{idx + 1}
                    </span>
                    <select
                      value={item.variant}
                      onChange={(e) => {
                        const updated = [...draft.spotlights];
                        updated[idx] = { ...item, variant: e.target.value as 'navy' | 'terracotta' };
                        setDraft({ ...draft, spotlights: updated });
                      }}
                      className="text-xs border border-neutral-300 px-2 py-1"
                    >
                      <option value="navy">Navy Tab</option>
                      <option value="terracotta">Terracotta Tab</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Tab Label</label>
                      <input
                        type="text"
                        value={item.tabLabel}
                        onChange={(e) => {
                          const updated = [...draft.spotlights];
                          updated[idx] = { ...item, tabLabel: e.target.value };
                          setDraft({ ...draft, spotlights: updated });
                        }}
                        className="w-full px-3 py-2 text-sm border border-neutral-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">CTA Button Label</label>
                      <input
                        type="text"
                        value={item.ctaLabel}
                        onChange={(e) => {
                          const updated = [...draft.spotlights];
                          updated[idx] = { ...item, ctaLabel: e.target.value };
                          setDraft({ ...draft, spotlights: updated });
                        }}
                        className="w-full px-3 py-2 text-sm border border-neutral-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">Hero Headline</label>
                    <input
                      type="text"
                      value={item.headline}
                      onChange={(e) => {
                        const updated = [...draft.spotlights];
                        updated[idx] = { ...item, headline: e.target.value };
                        setDraft({ ...draft, spotlights: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">Summary</label>
                    <textarea
                      rows={2}
                      value={item.summary}
                      onChange={(e) => {
                        const updated = [...draft.spotlights];
                        updated[idx] = { ...item, summary: e.target.value };
                        setDraft({ ...draft, spotlights: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">
                      Redirect URL (optional — https://... redirects directly without notice; leave blank for on-site page)
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.archaeological.org/..."
                      value={item.externalUrl || ''}
                      onChange={(e) => {
                        const updated = [...draft.spotlights];
                        updated[idx] = {
                          ...item,
                          externalUrl: e.target.value.trim() ? e.target.value : undefined,
                        };
                        setDraft({ ...draft, spotlights: updated });
                      }}
                      className="w-full px-3 py-2 text-xs border border-neutral-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-neutral-600">
                      Image URL or Upload Replacement Photo
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="text"
                        value={item.imageSrc}
                        onChange={(e) => {
                          const updated = [...draft.spotlights];
                          updated[idx] = {
                            ...item,
                            imageSrc: sanitizeImageUrl(e.target.value, item.imageSrc),
                          };
                          setDraft({ ...draft, spotlights: updated });
                        }}
                        className="flex-1 min-w-[200px] px-3 py-2 text-xs border border-neutral-300"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-[#00447C] text-white cursor-pointer hover:bg-[#00335E]">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], (url) => {
                              const updated = [...draft.spotlights];
                              updated[idx] = { ...item, imageSrc: url };
                              setDraft({ ...draft, spotlights: updated });
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ARCHAEOLOGISTS & HISTORY */}
        {activeTab === 'archaeologists' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#00447C]">
                Prominent Archaeologists &amp; Landmark Projects ({draft.archaeologists.length})
              </h2>
              <button
                type="button"
                onClick={addArchaeologist}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Archaeologist</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {draft.archaeologists.map((person, idx) => (
                <div key={person.id} className="bg-white border border-neutral-200 p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                    <span className="font-serif text-xl font-semibold text-[#1F1F1F]">
                      {person.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft({
                          ...draft,
                          archaeologists: draft.archaeologists.filter((a) => a.id !== person.id),
                        });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-red-700 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={person.name}
                        onChange={(e) => {
                          const updated = [...draft.archaeologists];
                          updated[idx] = { ...person, name: e.target.value };
                          setDraft({ ...draft, archaeologists: updated });
                        }}
                        className="w-full px-3 py-2 text-sm border border-neutral-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Category</label>
                      <select
                        value={person.eraCategory}
                        onChange={(e) => {
                          const updated = [...draft.archaeologists];
                          updated[idx] = {
                            ...person,
                            eraCategory: e.target.value as ArchaeologistProfile['eraCategory'],
                          };
                          setDraft({ ...draft, archaeologists: updated });
                        }}
                        className="w-full px-3 py-2 text-sm border border-neutral-300"
                      >
                        <option value="Historical Pioneer">Historical Pioneer</option>
                        <option value="Contemporary Director">Contemporary Director</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Dates / Role</label>
                      <input
                        type="text"
                        value={person.datesOrRole}
                        onChange={(e) => {
                          const updated = [...draft.archaeologists];
                          updated[idx] = { ...person, datesOrRole: e.target.value };
                          setDraft({ ...draft, archaeologists: updated });
                        }}
                        className="w-full px-3 py-2 text-sm border border-neutral-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Region</label>
                      <input
                        type="text"
                        value={person.region}
                        onChange={(e) => {
                          const updated = [...draft.archaeologists];
                          updated[idx] = { ...person, region: e.target.value };
                          setDraft({ ...draft, archaeologists: updated });
                        }}
                        className="w-full px-3 py-2 text-sm border border-neutral-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">Landmark Project</label>
                    <input
                      type="text"
                      value={person.landmarkProject}
                      onChange={(e) => {
                        const updated = [...draft.archaeologists];
                        updated[idx] = { ...person, landmarkProject: e.target.value };
                        setDraft({ ...draft, archaeologists: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">Summary</label>
                    <textarea
                      rows={2}
                      value={person.summary}
                      onChange={(e) => {
                        const updated = [...draft.archaeologists];
                        updated[idx] = { ...person, summary: e.target.value };
                        setDraft({ ...draft, archaeologists: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">Historical Significance</label>
                    <textarea
                      rows={2}
                      value={person.historicalSignificance}
                      onChange={(e) => {
                        const updated = [...draft.archaeologists];
                        updated[idx] = { ...person, historicalSignificance: e.target.value };
                        setDraft({ ...draft, archaeologists: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">
                      Project History (one entry per line)
                    </label>
                    <textarea
                      rows={3}
                      value={person.projectHistory.join('\n')}
                      onChange={(e) => {
                        const updated = [...draft.archaeologists];
                        updated[idx] = {
                          ...person,
                          projectHistory: e.target.value.split('\n').filter(Boolean),
                        };
                        setDraft({ ...draft, archaeologists: updated });
                      }}
                      className="w-full px-3 py-2 text-xs border border-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">
                      Redirect URL (optional — leave blank to open full on-site biography dossier)
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.archaeological.org/..."
                      value={person.externalUrl || ''}
                      onChange={(e) => {
                        const updated = [...draft.archaeologists];
                        updated[idx] = {
                          ...person,
                          externalUrl: e.target.value.trim() ? e.target.value : undefined,
                        };
                        setDraft({ ...draft, archaeologists: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-neutral-300"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 items-center">
                    <input
                      type="text"
                      value={person.imageSrc}
                      onChange={(e) => {
                        const updated = [...draft.archaeologists];
                        updated[idx] = {
                          ...person,
                          imageSrc: sanitizeImageUrl(e.target.value, person.imageSrc),
                        };
                        setDraft({ ...draft, archaeologists: updated });
                      }}
                      className="flex-1 min-w-[200px] px-3 py-2 text-xs border border-neutral-300"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) => {
                            const updated = [...draft.archaeologists];
                            updated[idx] = { ...person, imageSrc: url };
                            setDraft({ ...draft, archaeologists: updated });
                          })
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            {/* History Timeline Editor */}
            <div className="pt-4 border-t border-neutral-300 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl text-[#00447C]">
                  History &amp; Timeline Milestones
                </h3>
                <button
                  type="button"
                  onClick={addHistoryMilestone}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Milestone</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {draft.historyTimeline.map((ms, idx) => (
                  <div key={ms.id} className="bg-white border border-neutral-200 p-4 space-y-2">
                    <div className="flex justify-between items-center gap-2">
                      <input
                        type="text"
                        value={ms.year}
                        onChange={(e) => {
                          const updated = [...draft.historyTimeline];
                          updated[idx] = { ...ms, year: e.target.value };
                          setDraft({ ...draft, historyTimeline: updated });
                        }}
                        className="w-24 px-2 py-1 text-sm font-bold border border-neutral-300"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            historyTimeline: draft.historyTimeline.filter((h) => h.id !== ms.id),
                          })
                        }
                        className="text-xs text-red-700 font-bold"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={ms.title}
                      onChange={(e) => {
                        const updated = [...draft.historyTimeline];
                        updated[idx] = { ...ms, title: e.target.value };
                        setDraft({ ...draft, historyTimeline: updated });
                      }}
                      className="w-full px-2.5 py-1.5 text-sm font-bold border border-neutral-300"
                    />
                    <textarea
                      rows={3}
                      value={ms.description}
                      onChange={(e) => {
                        const updated = [...draft.historyTimeline];
                        updated[idx] = { ...ms, description: e.target.value };
                        setDraft({ ...draft, historyTimeline: updated });
                      }}
                      className="w-full px-2.5 py-1.5 text-xs border border-neutral-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: NEWS & FIELD REPORTS */}
        {activeTab === 'news' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#00447C]">
                News Dispatches &amp; Field Reports ({draft.dispatches.length})
              </h2>
              <button
                type="button"
                onClick={addDispatch}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add News Report</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {draft.dispatches.map((art, idx) => (
                <div key={art.id} className="bg-white border border-neutral-200 p-5 space-y-3">
                  <div className="flex justify-between items-center border-b border-neutral-200 pb-2">
                    <span className="text-xs font-bold uppercase text-[#C4451D]">
                      {art.sectionLabel} · {art.date}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          dispatches: draft.dispatches.filter((d) => d.id !== art.id),
                        })
                      }
                      className="text-xs font-bold text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={art.title}
                    onChange={(e) => {
                      const updated = [...draft.dispatches];
                      updated[idx] = { ...art, title: e.target.value };
                      setDraft({ ...draft, dispatches: updated });
                    }}
                    className="w-full px-3 py-2 text-sm font-bold border border-neutral-300"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={art.sectionLabel}
                      onChange={(e) => {
                        const updated = [...draft.dispatches];
                        updated[idx] = { ...art, sectionLabel: e.target.value };
                        setDraft({ ...draft, dispatches: updated });
                      }}
                      placeholder="Category"
                      className="px-2.5 py-1.5 text-xs border border-neutral-300"
                    />
                    <input
                      type="text"
                      value={art.date}
                      onChange={(e) => {
                        const updated = [...draft.dispatches];
                        updated[idx] = { ...art, date: e.target.value };
                        setDraft({ ...draft, dispatches: updated });
                      }}
                      placeholder="Date"
                      className="px-2.5 py-1.5 text-xs border border-neutral-300"
                    />
                    <input
                      type="text"
                      value={art.region}
                      onChange={(e) => {
                        const updated = [...draft.dispatches];
                        updated[idx] = { ...art, region: e.target.value };
                        setDraft({ ...draft, dispatches: updated });
                      }}
                      placeholder="Region"
                      className="px-2.5 py-1.5 text-xs border border-neutral-300"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={art.excerpt}
                    onChange={(e) => {
                      const updated = [...draft.dispatches];
                      updated[idx] = { ...art, excerpt: e.target.value };
                      setDraft({ ...draft, dispatches: updated });
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-300"
                  />
                  <textarea
                    rows={3}
                    value={art.paragraphs.join('\n\n')}
                    onChange={(e) => {
                      const updated = [...draft.dispatches];
                      updated[idx] = {
                        ...art,
                        paragraphs: e.target.value.split('\n\n').filter(Boolean),
                      };
                      setDraft({ ...draft, dispatches: updated });
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-300"
                  />
                  <input
                    type="url"
                    placeholder="Redirect URL (optional — https://www.archaeological.org/...)"
                    value={art.externalUrl || ''}
                    onChange={(e) => {
                      const updated = [...draft.dispatches];
                      updated[idx] = {
                        ...art,
                        externalUrl: e.target.value.trim() ? e.target.value : undefined,
                      };
                      setDraft({ ...draft, dispatches: updated });
                    }}
                    className="w-full px-3 py-1.5 text-xs border border-neutral-300"
                  />
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={art.imageSrc}
                      onChange={(e) => {
                        const updated = [...draft.dispatches];
                        updated[idx] = {
                          ...art,
                          imageSrc: sanitizeImageUrl(e.target.value, art.imageSrc),
                        };
                        setDraft({ ...draft, dispatches: updated });
                      }}
                      className="flex-1 px-3 py-1.5 text-xs border border-neutral-300"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) => {
                            const updated = [...draft.dispatches];
                            updated[idx] = { ...art, imageSrc: url };
                            setDraft({ ...draft, dispatches: updated });
                          })
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MAGAZINE & JOURNAL */}
        {activeTab === 'magazine' && (
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#00447C]">
                  Archaeology Magazine — Issue Settings
                </h2>
                <button
                  type="button"
                  onClick={addMagazineFeature}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Feature Story</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Issue Title</label>
                  <input
                    type="text"
                    value={draft.magazineIssue.issueTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        magazineIssue: { ...draft.magazineIssue, issueTitle: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-neutral-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">
                    Cover / Card Image
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={draft.magazineIssue.coverImageSrc}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          magazineIssue: {
                            ...draft.magazineIssue,
                            coverImageSrc: sanitizeImageUrl(
                              e.target.value,
                              draft.magazineIssue.coverImageSrc
                            ),
                          },
                        })
                      }
                      className="flex-1 px-3 py-2 text-xs border border-neutral-300"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setDraft({
                              ...draft,
                              magazineIssue: { ...draft.magazineIssue, coverImageSrc: url },
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-600 mb-1">
                  Homepage Card Highlights
                </label>
                <textarea
                  rows={2}
                  value={draft.magazineIssue.coverSummary}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      magazineIssue: { ...draft.magazineIssue, coverSummary: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-neutral-300"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
                {draft.magazineIssue.features.map((feat, idx) => (
                  <div key={feat.id} className="border border-neutral-200 p-4 space-y-2.5 bg-[#FAFAFA]">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-[#C4451D]">
                        {feat.department} · {feat.pageRange}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            magazineIssue: {
                              ...draft.magazineIssue,
                              features: draft.magazineIssue.features.filter((f) => f.id !== feat.id),
                            },
                          })
                        }
                        className="text-xs font-bold text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) => {
                        const features = [...draft.magazineIssue.features];
                        features[idx] = { ...feat, title: e.target.value };
                        setDraft({
                          ...draft,
                          magazineIssue: { ...draft.magazineIssue, features },
                        });
                      }}
                      className="w-full px-3 py-1.5 text-sm font-bold border border-neutral-300 bg-white"
                    />
                    <input
                      type="text"
                      value={feat.byline}
                      onChange={(e) => {
                        const features = [...draft.magazineIssue.features];
                        features[idx] = { ...feat, byline: e.target.value };
                        setDraft({
                          ...draft,
                          magazineIssue: { ...draft.magazineIssue, features },
                        });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-neutral-300 bg-white"
                    />
                    <textarea
                      rows={3}
                      value={feat.body.join('\n\n')}
                      onChange={(e) => {
                        const features = [...draft.magazineIssue.features];
                        features[idx] = {
                          ...feat,
                          body: e.target.value.split('\n\n').filter(Boolean),
                        };
                        setDraft({
                          ...draft,
                          magazineIssue: { ...draft.magazineIssue, features },
                        });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-neutral-300 bg-white"
                    />
                    <input
                      type="url"
                      placeholder="Redirect URL (optional — https://archaeology.org/...)"
                      value={feat.externalUrl || ''}
                      onChange={(e) => {
                        const features = [...draft.magazineIssue.features];
                        features[idx] = {
                          ...feat,
                          externalUrl: e.target.value.trim() ? e.target.value : undefined,
                        };
                        setDraft({
                          ...draft,
                          magazineIssue: { ...draft.magazineIssue, features },
                        });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-neutral-300 bg-white"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Optional feature photo URL"
                        value={feat.imageSrc || ''}
                        onChange={(e) => {
                          const features = [...draft.magazineIssue.features];
                          features[idx] = {
                            ...feat,
                            imageSrc: sanitizeImageUrl(e.target.value, feat.imageSrc || ''),
                          };
                          setDraft({
                            ...draft,
                            magazineIssue: { ...draft.magazineIssue, features },
                          });
                        }}
                        className="flex-1 px-2.5 py-1.5 text-xs border border-neutral-300 bg-white"
                      />
                      <label className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                        <Upload className="w-3 h-3" aria-hidden="true" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], (url) => {
                              const features = [...draft.magazineIssue.features];
                              features[idx] = { ...feat, imageSrc: url };
                              setDraft({
                                ...draft,
                                magazineIssue: { ...draft.magazineIssue, features },
                              });
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AJA Journal Card Settings */}
            <div className="bg-white border border-neutral-200 p-5 space-y-3">
              <h3 className="font-serif text-xl text-[#00447C]">
                American Journal of Archaeology (AJA) Card
              </h3>
              <textarea
                rows={2}
                value={draft.journalCard.issueNote}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    journalCard: { ...draft.journalCard, issueNote: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-neutral-300"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={draft.journalCard.imageSrc}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      journalCard: {
                        ...draft.journalCard,
                        imageSrc: sanitizeImageUrl(e.target.value, draft.journalCard.imageSrc),
                      },
                    })
                  }
                  className="flex-1 px-3 py-2 text-xs border border-neutral-300"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (url) =>
                        setDraft({
                          ...draft,
                          journalCard: { ...draft.journalCard, imageSrc: url },
                        })
                      )
                    }
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: EVENTS & FIELD SCHOOL */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#00447C]">
                Upcoming Events &amp; Lectures ({draft.events.length})
              </h2>
              <button
                type="button"
                onClick={addEvent}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Event</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {draft.events.map((ev, idx) => (
                <div key={ev.id} className="bg-white border border-neutral-200 p-4 space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#C4451D]">{ev.date}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          events: draft.events.filter((item) => item.id !== ev.id),
                        })
                      }
                      className="text-xs font-bold text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={ev.title}
                    onChange={(e) => {
                      const events = [...draft.events];
                      events[idx] = { ...ev, title: e.target.value };
                      setDraft({ ...draft, events });
                    }}
                    className="w-full px-3 py-1.5 text-sm font-bold border border-neutral-300"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={ev.date}
                      onChange={(e) => {
                        const events = [...draft.events];
                        events[idx] = { ...ev, date: e.target.value };
                        setDraft({ ...draft, events });
                      }}
                      className="px-2 py-1 text-xs border border-neutral-300"
                    />
                    <input
                      type="text"
                      value={ev.speaker}
                      onChange={(e) => {
                        const events = [...draft.events];
                        events[idx] = { ...ev, speaker: e.target.value };
                        setDraft({ ...draft, events });
                      }}
                      className="px-2 py-1 text-xs border border-neutral-300"
                    />
                    <input
                      type="text"
                      value={ev.cityLabel}
                      onChange={(e) => {
                        const events = [...draft.events];
                        events[idx] = { ...ev, cityLabel: e.target.value };
                        setDraft({ ...draft, events });
                      }}
                      className="px-2 py-1 text-xs border border-neutral-300"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={ev.abstract}
                    onChange={(e) => {
                      const events = [...draft.events];
                      events[idx] = { ...ev, abstract: e.target.value };
                      setDraft({ ...draft, events });
                    }}
                    className="w-full px-3 py-1.5 text-xs border border-neutral-300"
                  />
                  <input
                    type="url"
                    placeholder="Redirect URL (optional — https://www.archaeological.org/event/...)"
                    value={ev.externalUrl || ''}
                    onChange={(e) => {
                      const events = [...draft.events];
                      events[idx] = {
                        ...ev,
                        externalUrl: e.target.value.trim() ? e.target.value : undefined,
                      };
                      setDraft({ ...draft, events });
                    }}
                    className="w-full px-3 py-1.5 text-xs border border-neutral-300"
                  />
                </div>
              ))}
            </div>

            {/* Field School Editor */}
            <div className="bg-white border border-neutral-200 p-5 space-y-3">
              <h3 className="font-serif text-xl text-[#00447C]">
                Field School Banner &amp; Image
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={draft.fieldSchool.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      fieldSchool: { ...draft.fieldSchool, title: e.target.value },
                    })
                  }
                  className="px-3 py-2 text-sm font-bold border border-neutral-300"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={draft.fieldSchool.imageSrc}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        fieldSchool: {
                          ...draft.fieldSchool,
                          imageSrc: sanitizeImageUrl(
                            e.target.value,
                            draft.fieldSchool.imageSrc
                          ),
                        },
                      })
                    }
                    className="flex-1 px-3 py-2 text-xs border border-neutral-300"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setDraft({
                            ...draft,
                            fieldSchool: { ...draft.fieldSchool, imageSrc: url },
                          })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SECTIONS, ACTION CARDS & CONTACT */}
        {activeTab === 'sections' && (
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-5 space-y-4">
              <h2 className="font-serif text-2xl text-[#00447C]">
                Contact Details &amp; Institutional Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={draft.contact.phoneDisplay}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/[^0-9+]/g, '');
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          phoneDisplay: e.target.value,
                          phoneHref: `tel:${digits}`,
                        },
                      });
                    }}
                    className="w-full px-3 py-2 text-sm border border-neutral-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={draft.contact.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, email: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-neutral-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Office Hours</label>
                  <input
                    type="text"
                    value={draft.contact.hours}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, hours: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-neutral-300"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-600 mb-1">
                  Homepage Central Overview Paragraph
                </label>
                <textarea
                  rows={3}
                  value={draft.instituteSummary}
                  onChange={(e) => setDraft({ ...draft, instituteSummary: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-neutral-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {draft.actionCards.map((card, idx) => (
                <div key={card.id} className="bg-white border border-neutral-200 p-4 space-y-3">
                  <p className="text-xs font-bold uppercase text-[#C4451D]">
                    Action Card #{idx + 1}
                  </p>
                  <input
                    type="text"
                    value={card.uprightTitle}
                    onChange={(e) => {
                      const actionCards = [...draft.actionCards];
                      actionCards[idx] = { ...card, uprightTitle: e.target.value };
                      setDraft({ ...draft, actionCards });
                    }}
                    className="w-full px-3 py-1.5 text-sm font-bold border border-neutral-300"
                  />
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) => {
                      const actionCards = [...draft.actionCards];
                      actionCards[idx] = { ...card, description: e.target.value };
                      setDraft({ ...draft, actionCards });
                    }}
                    className="w-full px-3 py-1.5 text-xs border border-neutral-300"
                  />
                  <input
                    type="url"
                    placeholder="Redirect URL (optional — https://www.archaeological.org/...)"
                    value={card.externalUrl || ''}
                    onChange={(e) => {
                      const actionCards = [...draft.actionCards];
                      actionCards[idx] = {
                        ...card,
                        externalUrl: e.target.value.trim() ? e.target.value : undefined,
                      };
                      setDraft({ ...draft, actionCards });
                    }}
                    className="w-full px-3 py-1.5 text-xs border border-neutral-300"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={card.imageSrc}
                      onChange={(e) => {
                        const actionCards = [...draft.actionCards];
                        actionCards[idx] = {
                          ...card,
                          imageSrc: sanitizeImageUrl(e.target.value, card.imageSrc),
                        };
                        setDraft({ ...draft, actionCards });
                      }}
                      className="flex-1 px-2.5 py-1.5 text-xs border border-neutral-300"
                    />
                    <label className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold bg-[#00447C] text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) => {
                            const actionCards = [...draft.actionCards];
                            actionCards[idx] = { ...card, imageSrc: url };
                            setDraft({ ...draft, actionCards });
                          })
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: PUBLISH & EXPORT */}
        {activeTab === 'publish' && (
          <div className="bg-white border border-neutral-200 p-6 max-w-3xl space-y-5">
            <h2 className="font-serif text-2xl text-[#00447C]">
              Publish Live &amp; Backup Controls
            </h2>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {isSupabaseConfigured
                ? 'Your Supabase connection is active. Clicking "Publish Live" writes the current content directly to your Supabase database so every visitor sees your changes immediately.'
                : 'To publish admin changes permanently for all visitors, create a free Supabase project, run supabase/migrations/001_initial_schema.sql, and set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Render Environment Variables.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={applyAndSave}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815]"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>{isSupabaseConfigured ? 'Publish Live to Supabase' : 'Apply to Current Session'}</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download site-content.json</span>
              </button>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-neutral-300 text-neutral-700 hover:bg-neutral-50"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset to Defaults</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
