import { useState, useMemo } from 'react';
import { Search, MapPin, Briefcase, Calendar, Euro, ChevronRight, Award, Trash } from 'lucide-react';
import { Job } from '../types';
import { motion } from 'motion/react';

interface JobListProps {
  jobs: Job[];
  onSelectJob: (job: Job) => void;
  onPostNewJobClick?: () => void;
}

export default function JobList({ jobs, onSelectJob, onPostNewJobClick }: JobListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('Tous');
  const [selectedLocation, setSelectedLocation] = useState<string>('Toutes');

  // Derive unique contract types for filtering
  const contractTypes = useMemo(() => {
    const types = new Set(jobs.map((j) => j.type));
    return ['Tous', ...Array.from(types)];
  }, [jobs]);

  // Derive locations for filtering
  const locations = useMemo(() => {
    const places = new Set(
      jobs.map((j) => {
        if (j.location.includes('Paris')) return 'Paris';
        if (j.location.includes('Lyon')) return 'Lyon';
        if (j.location.includes('Bordeaux')) return 'Bordeaux';
        if (j.location.includes('Nantes')) return 'Nantes';
        if (j.location.includes('Marseille')) return 'Marseille';
        if (j.location.includes('Lille')) return 'Lille';
        return 'Autre';
      })
    );
    return ['Toutes', ...Array.from(places)];
  }, [jobs]);

  // Combined search and filtering logic
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesType = selectedType === 'Tous' || job.type === selectedType;

      const matchesLocation =
        selectedLocation === 'Toutes' ||
        job.location.toLowerCase().includes(selectedLocation.toLowerCase());

      return matchesSearch && matchesType && matchesLocation;
    });
  }, [jobs, searchTerm, selectedType, selectedLocation]);

  // Badge styling for contract types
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
    <div className="space-y-6" id="job-list-section">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="job-header-container">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight" id="jobs-title">
            Opportunités de Carrière
          </h2>
          <p className="text-slate-500 text-sm mt-1" id="jobs-sub">
            Découvrez nos {filteredJobs.length} offres d'emploi actives et postulez en quelques clics.
          </p>
        </div>

        {onPostNewJobClick && (
          <button
            onClick={onPostNewJobClick}
            className="self-start md:self-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-xs hover:shadow-sm transition-all flex items-center gap-2"
            id="post-job-button"
          >
            <Briefcase className="w-4 h-4" />
            Publier une offre
          </button>
        )}
      </div>

      {/* Advanced Filter Console */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-4" id="filter-console">
        {/* Search Input Row */}
        <div className="relative" id="main-search-wrapper">
          <Search className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5 pointer-events-none" />
          <input
            id="job-keyword-search"
            type="text"
            placeholder="Rechercher par poste, entreprise, compétence ou mot-clé..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 placeholder-slate-400 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none transition-all text-sm text-slate-800"
          />
        </div>

        {/* Filter Badges & Dropdowns Grid */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1" id="filters-row">
          {/* Contract Types Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap" id="contract-filter-tabs">
            <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">Contrats :</span>
            {contractTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all border ${
                  selectedType === type
                    ? 'bg-blue-600 text-white border-blue-600 shadow-3xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Location Dropdown */}
          <div className="flex items-center gap-2" id="location-dropdown-wrapper">
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Localisation :</span>
            <select
              id="location-filter-select"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'Toutes' ? 'Toutes les villes' : loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid listing */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="jobs-grid">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(index * 0.04, 0.4) }}
              className="bg-white border border-slate-200/80 rounded-2xl hover:border-blue-300 hover:shadow-xs transition-all duration-200 p-5 flex flex-col justify-between group"
              id={`job-card-${job.id}`}
            >
              <div>
                {/* Upper row: contract badge & date */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${getBadgeClass(job.type)}`} id={`contract-badge-${job.id}`}>
                    {job.type}
                  </span>
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1" id={`date-label-${job.id}`}>
                    <Calendar className="w-3.5 h-3.5" />
                    {job.postedDate}
                  </span>
                </div>

                {/* Main title */}
                <h3 className="font-sans font-bold text-lg text-slate-800 leading-snug group-hover:text-blue-600 transition-colors" id={`job-title-${job.id}`}>
                  {job.title}
                </h3>

                {/* Company & Info metadata */}
                <div className="flex items-center gap-3 mt-2 text-sm text-slate-600" id={`job-meta-${job.id}`}>
                  <div className={`w-8 h-8 rounded-lg ${job.logo} flex items-center justify-center font-bold text-xs shrink-0 shadow-3xs`}>
                    {job.company.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700">{job.company}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {job.location}
                    </p>
                  </div>
                </div>

                {/* Description Snippet */}
                <p className="text-xs text-slate-500 mt-3 line-clamp-2 leading-relaxed" id={`job-desc-snippet-${job.id}`}>
                  {job.description}
                </p>

                {/* Key Skills listed inside card */}
                <div className="flex flex-wrap gap-1 mt-4" id={`job-skills-snippet-${job.id}`}>
                  {job.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 text-[10px] font-medium bg-slate-50 text-slate-600 rounded-md border border-slate-200/50"
                    >
                      {skill}
                    </span>
                  ))}
                  {job.skills.length > 3 && (
                    <span className="text-[10px] text-slate-400 mt-0.5 font-medium">
                      +{job.skills.length - 3} de plus
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom detail action button */}
              <div className="border-t border-slate-100 pt-4 mt-4 flex items-center justify-between" id={`job-row-bottom-${job.id}`}>
                <div className="flex items-center gap-1 text-slate-600" id={`job-salary-container-${job.id}`}>
                  <Euro className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-700">{job.salary}</span>
                </div>

                <button
                  id={`view-detail-btn-${job.id}`}
                  onClick={() => onSelectJob(job)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-blue-600 hover:text-white bg-blue-50 hover:bg-blue-600 rounded-lg border border-blue-100 hover:border-blue-600 transition-all duration-200 flex items-center gap-1"
                >
                  Voir détails
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center" id="no-jobs-found">
          <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800">Aucune offre trouvée</h3>
          <p className="text-slate-500 text-sm mt-1">
            Essayez de modifier vos filtres ou vos termes de recherche pour trouver des offres correspondantes.
          </p>
          {(searchTerm || selectedType !== 'Tous' || selectedLocation !== 'Toutes') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('Tous');
                setSelectedLocation('Toutes');
              }}
              className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors border border-slate-200"
              id="reset-filters-btn"
            >
              Réinitialiser tous les filtres
            </button>
          )}
        </div>
      )}
    </div>
  );
}
