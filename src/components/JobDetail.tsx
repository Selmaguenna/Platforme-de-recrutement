import { ArrowLeft, MapPin, Briefcase, Calendar, Euro, Award, Send, Users } from 'lucide-react';
import { Job } from '../types';

interface JobDetailProps {
  job: Job;
  onBackToList: () => void;
  onApply: (job: Job) => void;
}

export default function JobDetail({ job, onBackToList, onApply }: JobDetailProps) {
  // Compute badge color classes
  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'CDI':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'CDD':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Alternance':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Stage':
        return 'bg-violet-100 text-violet-700 border-violet-200';
      case 'Freelance':
        return 'bg-sky-100 text-sky-700 border-sky-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6" id="job-detail-section">
      {/* Back Button */}
      <button
        onClick={onBackToList}
        className="px-3 py-1.5 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold rounded-lg transition-all inline-flex items-center gap-1.5"
        id="back-to-jobs-btn"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Retour aux offres d'emploi
      </button>

      {/* Hero Header Block */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-xs" id="job-detail-hero">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex items-start gap-4">
            {/* Company logo initials placeholder */}
            <div className={`w-14 h-14 rounded-2xl ${job.logo} flex items-center justify-center font-bold text-lg shrink-0 shadow-xs`} id="job-detail-logo">
              {job.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-2.5 py-0.5 text-xs font-bold rounded-lg border ${getBadgeClass(job.type)}`} id="job-detail-type-badge">
                  {job.type}
                </span>
                <span className="text-xs text-slate-400 font-medium">Publié {job.postedDate.toLowerCase()}</span>
              </div>
              <h1 className="font-sans font-extrabold text-xl md:text-2xl text-slate-800 tracking-tight mt-2" id="job-detail-title">
                {job.title}
              </h1>
              <p className="text-slate-600 font-semibold text-sm mt-1" id="job-detail-company">
                {job.company}
              </p>
            </div>
          </div>

          <button
            onClick={() => onApply(job)}
            className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2"
            id="job-detail-apply-top-btn"
          >
            <Send className="w-4 h-4" />
            Postuler maintenant
          </button>
        </div>

        {/* Quick details grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-100 pt-6 mt-6 text-sm" id="job-quick-specs">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider block">Localisation</span>
            <div className="text-slate-700 font-semibold flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
              <span>{job.location}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider block">Contrat</span>
            <div className="text-slate-700 font-semibold flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-500 shrink-0" />
              <span>{job.type}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider block">Rémunération</span>
            <div className="text-slate-700 font-semibold flex items-center gap-1.5">
              <Euro className="w-4 h-4 text-blue-500 shrink-0" />
              <span>{job.salary}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider block">Expérience</span>
            <div className="text-slate-700 font-semibold flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-500 shrink-0" />
              <span>{job.experience}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Layout Split: Left main, Right sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="job-detail-core-layout">
        {/* Main Job details column (2/3 width on desktop) */}
        <div className="lg:col-span-2 space-y-6" id="main-details-col">
          {/* Description Block */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 space-y-4" id="job-description-block">
            <h3 className="font-sans font-bold text-lg text-slate-800 border-b border-slate-100 pb-3" id="job-desc-title">
              Description du poste
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line" id="job-desc-body">
              {job.description}
            </p>
          </div>

          {/* Required Skills Block */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 space-y-4" id="job-skills-block">
            <h3 className="font-sans font-bold text-lg text-slate-800 border-b border-slate-100 pb-3" id="job-skills-title">
              Compétences attendues et requises
            </h3>
            <div className="flex flex-wrap gap-2 pt-1" id="job-skills-tags-container">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-xl border border-blue-100/60"
                  id={`skill-tag-${skill}`}
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-2">
              ⚠️ Nous apprécions également les profils autodidactes et la curiosité d'esprit pour d'autres technologies connexes.
            </p>
          </div>
        </div>

        {/* Info Sidebar Column (1/3 width on desktop) */}
        <div className="space-y-6" id="sidebar-details-col">
          {/* Company Card widget */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4" id="company-card-widget">
            <h3 className="font-sans font-bold text-md text-slate-800 border-b border-slate-100 pb-3" id="company-widget-title">
              À propos de l'entreprise
            </h3>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${job.logo} flex items-center justify-center font-bold text-sm shadow-3xs`}>
                {job.company.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">{job.company}</h4>
                <span className="text-[11px] text-slate-400 font-medium">Recruteur Direct</span>
              </div>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed" id="company-desc-text">
              {job.companyDesc}
            </p>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/50 flex items-center gap-2 text-xs text-slate-600">
              <Users className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Plus de 150 employés collaboratifs</span>
            </div>
          </div>

          {/* Action Callout Panel */}
          <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-xs relative overflow-hidden" id="apply-callout-widget">
            {/* Background design accents */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-blue-500/30 rounded-full" />
            <div className="absolute -left-10 -top-10 w-24 h-24 bg-blue-400/20 rounded-full" />

            <div className="relative z-10 space-y-3">
              <h4 className="font-sans font-extrabold text-lg leading-tight">Prêt(e) à relever ce défi d'envergure ?</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Notre processus de recrutement est ultra-rapide et transparent. Postulez en téléversant votre CV. Un recruteur étudiera votre dossier sous 48h !
              </p>
              <button
                onClick={() => onApply(job)}
                className="w-full mt-2 bg-white text-blue-600 font-bold text-sm py-2 px-4 rounded-xl shadow-xs hover:bg-blue-50 hover:shadow-sm transition-all text-center block"
                id="job-detail-apply-sidebar-btn"
              >
                Postuler à cette offre
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
