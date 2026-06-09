import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';
import ApplicationForm from './components/ApplicationForm';
import CandidateProfiles from './components/CandidateProfiles';
import HRDashboard from './components/HRDashboard';

import { mockJobs, mockCandidates, mockInitialApplications } from './data/mockData';
import { Job, Candidate, Application, ApplicationStatus } from './types';
import { Briefcase, FileText, LayoutDashboard, Sparkles, LogIn } from 'lucide-react';

export default function App() {
  // Navigation active tabs: 'jobs' (Public jobs), 'profiles' (Talents database), 'hr' (HR control board)
  const [currentTab, setCurrentTab] = useState<'jobs' | 'profiles' | 'hr'>('jobs');
  
  // Mobile navigation expansion drawer toggle
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Focus detail selected states
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  // Centralized state engine backed by localStorage for authentic demo simulation
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('connectrh_jobs');
    return saved ? JSON.parse(saved) : mockJobs;
  });

  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    const saved = localStorage.getItem('connectrh_candidates');
    return saved ? JSON.parse(saved) : mockCandidates;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('connectrh_applications');
    return saved ? JSON.parse(saved) : mockInitialApplications;
  });

  // Save states to localStorage whenever modified
  useEffect(() => {
    localStorage.setItem('connectrh_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('connectrh_candidates', JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem('connectrh_applications', JSON.stringify(applications));
  }, [applications]);

  // Handler: Select a job card to view detail page
  const handleSelectJob = (job: Job) => {
    setSelectedJob(job);
    setIsApplying(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler: Enter job applying form overlay
  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setIsApplying(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler: Return back to search index
  const handleBackToList = () => {
    setSelectedJob(null);
    setIsApplying(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler: Submit applicant form
  const handleApplicationSubmit = (
    newApp: Omit<Application, 'id' | 'appliedDate' | 'status'>
  ) => {
    const fullApplication: Application = {
      ...newApp,
      id: `app-custom-${Date.now()}`,
      status: 'Nouveau',
      appliedDate: new Date().toISOString().split('T')[0] // Format: YYYY-MM-DD
    };

    setApplications((prev) => [fullApplication, ...prev]);

    // OPTIONAL: Automatically append details to candidate profile index so recruiters can inspect them instantly
    const candidateExists = candidates.some(
      (c) => c.fullName.toLowerCase() === newApp.candidateName.toLowerCase()
    );

    if (!candidateExists) {
      const generatedCandidate: Candidate = {
        id: `cand-gen-${Date.now()}`,
        fullName: newApp.candidateName,
        title: newApp.jobTitle,
        avatar: newApp.candidateName
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
        email: newApp.candidateEmail,
        phone: newApp.candidatePhone,
        experienceYears: 1,
        skills: jobs.find((j) => j.id === newApp.jobId)?.skills.slice(0, 3) || ['Communication'],
        summary: newApp.candidateMessage.slice(0, 150) + '...',
        experiences: [
          {
            role: `Candidat - ${newApp.jobTitle}`,
            company: newApp.company,
            period: 'Récemment postulé',
            description: "Candidature spontanée effectuée en ligne."
          }
        ],
        cvFileName: newApp.candidateCvName
      };

      setCandidates((prev) => [generatedCandidate, ...prev]);
    }
  };

  // Handler: Change job application workflow status (Nouveau, En cours, Retenu, Refusé)
  const handleUpdateApplicationStatus = (appId: string, newStatus: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status: newStatus } : app))
    );
  };

  // Handler: Create and publish a new job vacancy vacancy from RH desk
  const handlePostNewJob = (newJobData: Omit<Job, 'id' | 'postedDate' | 'logo'>) => {
    // Generate attractive contrast background styles for corporate logo initials
    const themeBgColors = [
      'bg-blue-600 text-white',
      'bg-indigo-600 text-white',
      'bg-violet-600 text-white',
      'bg-sky-600 text-white',
      'bg-emerald-600 text-white',
      'bg-amber-600 text-white',
      'bg-rose-600 text-white'
    ];
    const computedLogoTheme = themeBgColors[Math.floor(Math.random() * themeBgColors.length)];

    const finalJob: Job = {
      ...newJobData,
      id: `job-custom-${Date.now()}`,
      logo: computedLogoTheme,
      postedDate: "Il y a 1 instant"
    };

    setJobs((prev) => [finalJob, ...prev]);
  };

  // Handler: Delete an application
  const handleDeleteApplication = (appId: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== appId));
  };

  return (
    <div id="app-root-layout" className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans">
      
      {/* Sidebar navigation on Left (Desktop) or sliding Drawer (Mobile) */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // Auto clear detail stacks when swapping tabs to ensure smooth UX
          setSelectedJob(null);
          setIsApplying(false);
        }}
        isOpen={isMobileSidebarOpen}
        setIsOpen={setIsMobileSidebarOpen}
        applicantCount={applications.length}
      />

      {/* Right Content Area containing Header & Main */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Sleek Header / Active User */}
        <header className="hidden lg:flex h-16 bg-white border-b border-slate-200 px-8 items-center justify-between sticky top-0 z-10 w-full shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Navigation</span>
            <span className="text-slate-300">/</span>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
              {currentTab === 'jobs' ? "Offres d'emploi" : currentTab === 'profiles' ? "Profils candidats" : "Tableau de bord RH"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-[10px] bg-slate-50 border border-slate-200 text-slate-500 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Mode Recruteur Live
            </div>
          </div>
        </header>

        {/* Main Action Viewport */}
        <main className="flex-1 flex flex-col pt-6 pb-12 px-4 sm:px-6 md:px-8 max-w-7xl w-full mx-auto overflow-x-hidden">
          {/* Core dynamic content render engine based on active page route */}
          <section className="flex-1 animate-fade-in" id="main-content-section">
            {currentTab === 'jobs' && (
              <>
                {isApplying && selectedJob ? (
                  <ApplicationForm
                    job={selectedJob}
                    onBackToDetail={() => setIsApplying(false)}
                    onSubmitSuccess={handleApplicationSubmit}
                  />
                ) : selectedJob ? (
                  <JobDetail
                    job={selectedJob}
                    onBackToList={handleBackToList}
                    onApply={handleApplyClick}
                  />
                ) : (
                  <JobList
                    jobs={jobs}
                    onSelectJob={handleSelectJob}
                    onPostNewJobClick={() => {
                      setCurrentTab('hr');
                    }}
                  />
                )}
              </>
            )}

            {currentTab === 'profiles' && (
              <CandidateProfiles candidates={candidates} />
            )}

            {currentTab === 'hr' && (
              <HRDashboard
                jobs={jobs}
                applications={applications}
                onUpdateStatus={handleUpdateApplicationStatus}
                onPostNewJob={handlePostNewJob}
                onDeleteApplication={handleDeleteApplication}
              />
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
