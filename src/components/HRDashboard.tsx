import { useState, useMemo, FormEvent } from 'react';
import { Briefcase, FolderEdit, CheckCircle, Clock, Trash, Plus, Check, X, FileText, ChevronDown, ChevronUp, User, Users, Mail, Phone, Calendar, Send } from 'lucide-react';
import { Job, Application, ApplicationStatus } from '../types';
import { motion } from 'motion/react';

interface HRDashboardProps {
  jobs: Job[];
  applications: Application[];
  onUpdateStatus: (applicationId: string, newStatus: ApplicationStatus) => void;
  onPostNewJob: (job: Omit<Job, 'id' | 'postedDate' | 'logo'>) => void;
  onDeleteApplication?: (id: string) => void;
}

export default function HRDashboard({
  jobs,
  applications,
  onUpdateStatus,
  onPostNewJob,
  onDeleteApplication
}: HRDashboardProps) {
  // Navigation internal view inside RH (either "list" or "new-job")
  const [internalTab, setInternalTab] = useState<'applications' | 'new-job'>('applications');
  
  // Track expanded application IDs to view letter details
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);

  // Job posting states
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newLocation, setNewLocation] = useState('Paris (75) - Hybride');
  const [newType, setNewType] = useState<Job['type']>('CDI');
  const [newSalary, setNewSalary] = useState('40k€ - 48k€ / an');
  const [newExperience, setNewExperience] = useState('2-3 ans');
  const [newDescription, setNewDescription] = useState('');
  const [newSkillsInput, setNewSkillsInput] = useState('');
  const [newCompanyDesc, setNewCompanyDesc] = useState('');
  
  // Errors state for job release
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Filter application list
  const [statusFilter, setStatusFilter] = useState<'Tous' | ApplicationStatus>('Tous');

  // Compute stat metrics
  const stats = useMemo(() => {
    const totalJobs = jobs.length;
    const totalApps = applications.length;
    const countNew = applications.filter((a) => a.status === 'Nouveau').length;
    const countInProgress = applications.filter((a) => a.status === 'En cours').length;
    const countAccepted = applications.filter((a) => a.status === 'Retenu').length;
    const countRejected = applications.filter((a) => a.status === 'Refusé').length;

    return { totalJobs, totalApps, countNew, countInProgress, countAccepted, countRejected };
  }, [jobs, applications]);

  // Filter applications
  const filteredApps = useMemo(() => {
    if (statusFilter === 'Tous') return applications;
    return applications.filter((app) => app.status === statusFilter);
  }, [applications, statusFilter]);

  // Handle job draft submission
  const postJobSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!newTitle.trim()) errors.title = 'Le titre du poste est requis.';
    if (!newCompany.trim()) errors.company = "Le nom de l'entreprise est requis.";
    if (!newDescription.trim()) errors.description = 'La description du poste est requise.';
    if (!newSkillsInput.trim()) errors.skills = 'Veuillez renseigner au moins une compétence.';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Convert skills text input to array of strings
    const skillsArray = newSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    onPostNewJob({
      title: newTitle,
      company: newCompany,
      location: newLocation,
      type: newType,
      salary: newSalary,
      experience: newExperience,
      description: newDescription,
      skills: skillsArray,
      companyDesc: newCompanyDesc.trim() || `${newCompany} est une entreprise technologique en forte croissance.`
    });

    // Reset fields
    setNewTitle('');
    setNewCompany('');
    setNewDescription('');
    setNewSkillsInput('');
    setNewCompanyDesc('');
    setFormErrors({});
    
    // Direct back to lists with success
    setInternalTab('applications');
  };

  // Expand helper
  const toggleExpand = (appId: string) => {
    setExpandedAppId(expandedAppId === appId ? null : appId);
  };

  // Helpers for styling application status badges
  const getStatusClasses = (status: ApplicationStatus) => {
    switch (status) {
      case 'Nouveau':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'En cours':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Retenu':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Refusé':
        return 'bg-rose-100 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="space-y-6" id="hr-dashboard-section">
      {/* Upper header action area */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" id="hr-header-box">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight" id="hr-dashboard-title">
            Espace de Recrutement RH
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Gérez vos offres publiées et pilotez le suivi opérationnel de tous vos candidats.
          </p>
        </div>

        {/* Local Tab Switch selection controls */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start" id="hr-internal-tabs">
          <button
            onClick={() => setInternalTab('applications')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
              internalTab === 'applications'
                ? 'bg-white text-blue-600 shadow-3xs'
                : 'text-slate-600 hover:text-slate-800'
            }`}
            id="hr-tab-applications-btn"
          >
            Candidatures reçu
          </button>
          <button
            onClick={() => setInternalTab('new-job')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1 ${
              internalTab === 'new-job'
                ? 'bg-white text-blue-600 shadow-3xs'
                : 'text-slate-600 hover:text-slate-800'
            }`}
            id="hr-tab-new-job-btn"
          >
            <Plus className="w-3.5 h-3.5" />
            Créer Poste
          </button>
        </div>
      </div>

      {/* Bento Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in" id="hr-stats-bento">
        {/* Card 1: Total Jobs */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Offres Actives</span>
            <span className="text-2xl font-black text-slate-800 block mt-1" id="stat-total-jobs">{stats.totalJobs}</span>
          </div>
          <div className="mt-4">
            <div className="text-[10px] text-slate-400 font-medium mb-1 flex items-center justify-between">
              <span>Objectif trimestriel</span>
              <span>{Math.round((stats.totalJobs / 20) * 100)}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min((stats.totalJobs / 20) * 100, 100)}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Card 2: Total candidatures */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Candidatures</span>
            <span className="text-2xl font-black text-slate-800 block mt-1" id="stat-total-apps">{stats.totalApps}</span>
          </div>
          <div className="mt-4 pt-1">
            <p className="text-xs text-green-600 font-bold flex items-center gap-1">
              <span>↑ +12% cette semaine</span>
            </p>
          </div>
        </div>

        {/* Card 3: En Cours Tracker */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">En Instruction</span>
            <span className="text-2xl font-black text-slate-800 block mt-1" id="stat-pending-apps">{stats.countInProgress + stats.countNew}</span>
          </div>
          <div className="mt-4 pt-1">
            <p className="text-xs text-amber-600 font-bold">
              4 entretiens urgents
            </p>
          </div>
        </div>

        {/* Card 4: Retenus */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Recrutés</span>
            <span className="text-2xl font-black text-slate-800 block mt-1" id="stat-accepted-apps">{stats.countAccepted}</span>
          </div>
          <div className="mt-4 pt-1">
            <p className="text-xs text-slate-500 font-medium">
              Objectif mensuel : 12
            </p>
          </div>
        </div>
      </div>

      {internalTab === 'applications' ? (
        /* Applications manager tab */
        <div className="space-y-6" id="dashboard-applications-view">
          {/* Quick status bar filters */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="app-filter-console">
            <div className="flex items-center gap-2 flex-wrap" id="status-quick-pills">
              <span className="text-xs font-semibold text-slate-500">Filtrer par statut :</span>
              <button
                onClick={() => setStatusFilter('Tous')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  statusFilter === 'Tous'
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                id="filter-all-apps"
              >
                Tous ({applications.length})
              </button>
              <button
                onClick={() => setStatusFilter('Nouveau')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all border ${
                  statusFilter === 'Nouveau'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-3xs'
                    : 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100/60'
                }`}
                id="filter-new-apps"
              >
                Nouveau ({stats.countNew})
              </button>
              <button
                onClick={() => setStatusFilter('En cours')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all border ${
                  statusFilter === 'En cours'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-3xs'
                    : 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100/60'
                }`}
                id="filter-pending-apps"
              >
                En cours ({stats.countInProgress})
              </button>
              <button
                onClick={() => setStatusFilter('Retenu')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all border ${
                  statusFilter === 'Retenu'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-3xs'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100/60'
                }`}
                id="filter-accepted-apps"
              >
                Retenu ({stats.countAccepted})
              </button>
              <button
                onClick={() => setStatusFilter('Refusé')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all border ${
                  statusFilter === 'Refusé'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-3xs'
                    : 'bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100/60'
                }`}
                id="filter-rejected-apps"
              >
                Refusé ({stats.countRejected})
              </button>
            </div>

            <span className="text-xs text-slate-400 font-bold" id="metrics-counter">
              Affichage de {filteredApps.length} candidature(s)
            </span>
          </div>

          {/* Candidates Application list container */}
          {filteredApps.length > 0 ? (
            <div className="space-y-4" id="applications-stack">
              {filteredApps.map((app) => {
                const isExpanded = expandedAppId === app.id;
                return (
                  <div
                    key={app.id}
                    className="bg-white border border-slate-200/80 rounded-2xl shadow-3xs transition-all overflow-hidden"
                    id={`app-card-wrapper-${app.id}`}
                  >
                    {/* Header Row Clickable for expanding details */}
                    <div
                      onClick={() => toggleExpand(app.id)}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                      id={`app-card-bar-${app.id}`}
                    >
                      {/* Left: Applicant identification info */}
                      <div className="flex items-center gap-3.5">
                        {/* Circle Avatar Initials */}
                        <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200">
                          {app.candidateName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-sans font-bold text-sm text-slate-800">{app.candidateName}</h3>
                            <span className="text-[10px] text-slate-400 font-medium">Postulé le {app.appliedDate}</span>
                          </div>
                          <div className="text-slate-500 text-xs mt-1 flex items-center gap-1 flex-wrap">
                            <span className="font-semibold text-slate-700">{app.jobTitle}</span>
                            <span className="text-slate-300">·</span>
                            <span className="text-slate-400 text-[11px] font-medium">{app.company}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right side: Status with toggles and drop down */}
                      <div className="flex items-center gap-3 self-end md:self-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Current Status pill badge */}
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${getStatusClasses(app.status)}`} id={`app-curr-badge-${app.id}`}>
                          {app.status}
                        </span>

                        {/* Interactive Status quick actions selector to bypass heavy menus */}
                        <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 p-1 rounded-lg" id={`app-actions-${app.id}`}>
                          <button
                            onClick={() => onUpdateStatus(app.id, 'En cours')}
                            title="Placer en instruction"
                            className={`p-1 rounded-md transition-colors ${
                              app.status === 'En cours'
                                ? 'bg-amber-600 text-white'
                                : 'text-slate-400 hover:text-amber-600 hover:bg-slate-200'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onUpdateStatus(app.id, 'Retenu')}
                            title="Retenir le candidat"
                            className={`p-1 rounded-md transition-colors ${
                              app.status === 'Retenu'
                                ? 'bg-emerald-600 text-white'
                                : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onUpdateStatus(app.id, 'Refusé')}
                            title="Décliner la candidature"
                            className={`p-1 rounded-md transition-colors ${
                              app.status === 'Refusé'
                                ? 'bg-rose-600 text-white'
                                : 'text-slate-400 hover:text-rose-600 hover:bg-slate-200'
                            }`}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Delete action */}
                        {onDeleteApplication && (
                          <button
                            onClick={() => onDeleteApplication(app.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                            title="Supprimer la candidature"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        )}

                        {/* Expand indicators */}
                        <div className="p-1 text-slate-400 hover:text-slate-600">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {/* Exploded Expanded candidates letter message & resume container */}
                    {isExpanded && (
                      <div className="px-5 pb-5 border-t border-slate-100 bg-slate-50/40 space-y-4" id={`app-exploded-info-${app.id}`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs" id={`app-contact-metrics-${app.id}`}>
                          {/* Left Contact coordinates info */}
                          <div className="space-y-2 bg-white p-3.5 rounded-xl border border-slate-200/50">
                            <h4 className="font-bold text-slate-700 flex items-center gap-1.5 text-xs pb-1.5 border-b border-slate-100">
                              <User className="w-3.5 h-3.5 text-blue-500" />
                              Informations candidat
                            </h4>
                            <div className="space-y-1.5 pt-0.5 text-slate-600">
                              <p className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="font-semibold text-slate-800">{app.candidateEmail}</span>
                              </p>
                              <p className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{app.candidatePhone}</span>
                              </p>
                              <p className="flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="font-mono text-slate-500 truncate cursor-help" title="Download Simulated Resume">
                                  {app.candidateCvName}
                                </span>
                              </p>
                            </div>
                          </div>

                          {/* Right side: Status actions selector controls */}
                          <div className="space-y-2 bg-white p-3.5 rounded-xl border border-slate-200/50">
                            <h4 className="font-bold text-slate-700 flex items-center gap-1.5 text-xs pb-1.5 border-b border-slate-100">
                              <FolderEdit className="w-3.5 h-3.5 text-blue-500" />
                              Suivi d'avancement RH
                            </h4>
                            <div className="space-y-2 pt-1 text-slate-600">
                              <p className="text-[11px] text-slate-400 mb-1">Passer le statut à une nouvelle étape :</p>
                              <div className="flex flex-wrap gap-1.5">
                                {(['Nouveau', 'En cours', 'Retenu', 'Refusé'] as ApplicationStatus[]).map((st) => (
                                  <button
                                    key={st}
                                    onClick={() => onUpdateStatus(app.id, st)}
                                    className={`px-2.5 py-1 text-xs rounded-md font-semibold transition-all border ${
                                      app.status === st
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                    }`}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Motivation Message field */}
                        <div className="bg-white p-4 rounded-xl border border-slate-200/50 space-y-2">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">
                            Message et Lettre de motivation
                          </span>
                          <p className="text-slate-600 text-xs leading-relaxed whitespace-pre-line" id={`app-message-text-${app.id}`}>
                            {app.candidateMessage}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center" id="hr-dashboard-empty">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800">Aucune candidature correspondante</h3>
              <p className="text-slate-500 text-sm mt-1">
                Aucune candidature n'est filtrée sous l'onglet <strong>{statusFilter}</strong>.
              </p>
              {statusFilter !== 'Tous' && (
                <button
                  onClick={() => setStatusFilter('Tous')}
                  className="mt-4 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors border border-slate-200"
                  id="reset-filter-pills-btn"
                >
                  Afficher toutes les candidatures
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Releases Job publishing form container */
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs max-w-3xl"
          id="post-job-form-box"
        >
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h3 className="text-lg font-bold text-slate-800">Éditer et Publier un Nouveau Poste</h3>
            <p className="text-slate-400 text-xs">Le poste sera immédiatement ajouté aux opportunités actives.</p>
          </div>

          <form onSubmit={postJobSubmit} className="space-y-5" id="form-rh-job-creator">
            {/* Row Title & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="job-title-input" className="text-xs font-bold text-slate-700 block">Titre du poste <span className="text-rose-500">*</span></label>
                <input
                  id="job-title-input"
                  type="text"
                  placeholder="Ex: Développeur React Senior"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
                />
                {formErrors.title && <p className="text-rose-500 text-[10px] font-semibold">{formErrors.title}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="company-name-input" className="text-xs font-bold text-slate-700 block">Nom de l'entreprise <span className="text-rose-500">*</span></label>
                <input
                  id="company-name-input"
                  type="text"
                  placeholder="Ex: Google France"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
                />
                {formErrors.company && <p className="text-rose-500 text-[10px] font-semibold">{formErrors.company}</p>}
              </div>
            </div>

            {/* Row Contract type, location */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label htmlFor="job-type-select" className="text-xs font-bold text-slate-700 block">Type de contrat</label>
                <select
                  id="job-type-select"
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as Job['type'])}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white focus:outline-none transition-all cursor-pointer text-slate-800"
                >
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Alternance">Alternance</option>
                  <option value="Stage">Stage</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="job-location-input" className="text-xs font-bold text-slate-700 block">Lieu</label>
                <input
                  id="job-location-input"
                  type="text"
                  placeholder="Ex: Paris (75) - Hybride"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="job-salary-input" className="text-xs font-bold text-slate-700 block">Rémunération / Budget</label>
                <input
                  id="job-salary-input"
                  type="text"
                  placeholder="Ex: 45k€ - 55k€ / an"
                  value={newSalary}
                  onChange={(e) => setNewSalary(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Experience, Skills row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="job-experience-input" className="text-xs font-bold text-slate-700 block">Expérience requise</label>
                <input
                  id="job-experience-input"
                  type="text"
                  placeholder="Ex: 2-3 ans, Débutant"
                  value={newExperience}
                  onChange={(e) => setNewExperience(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="job-skills-input" className="text-xs font-bold text-slate-700 block">Compétences (séparer par des virgules) <span className="text-rose-500">*</span></label>
                <input
                  id="job-skills-input"
                  type="text"
                  placeholder="Ex: React, Node.js, TypeScript, CSS"
                  value={newSkillsInput}
                  onChange={(e) => setNewSkillsInput(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
                />
                <span className="text-[10px] text-slate-400">Rôle listant les compétences clés recherchées.</span>
                {formErrors.skills && <p className="text-rose-500 text-[10px] font-semibold">{formErrors.skills}</p>}
              </div>
            </div>

            {/* Description details */}
            <div className="space-y-1">
              <label htmlFor="job-desc-textarea" className="text-xs font-bold text-slate-700 block">Description de la mission <span className="text-rose-500">*</span></label>
              <textarea
                id="job-desc-textarea"
                rows={4}
                placeholder="Décrivez les objectifs et challenges du poste..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
              />
              {formErrors.description && <p className="text-rose-500 text-[10px] font-semibold">{formErrors.description}</p>}
            </div>

            {/* Company desc details */}
            <div className="space-y-1">
              <label htmlFor="company-desc-textarea" className="text-xs font-bold text-slate-700 block">À propos de l'entreprise</label>
              <textarea
                id="company-desc-textarea"
                rows={2}
                placeholder="Présentez l'entreprise, son équipe et sa vision..."
                value={newCompanyDesc}
                onChange={(e) => setNewCompanyDesc(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50 focus:bg-white focus:outline-none transition-all text-slate-800"
              />
            </div>

            {/* Controls */}
            <div className="border-t border-slate-100 pt-5 flex items-center justify-end gap-3" id="form-job-controls">
              <button
                type="button"
                onClick={() => setInternalTab('applications')}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-lg transition-colors"
                id="cancel-job-creation"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-xs hover:shadow-md transition-colors flex items-center gap-1.5"
                id="publish-job-submit"
              >
                <Send className="w-3.5 h-3.5" />
                Publier l'opportunité
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </div>
  );
}
