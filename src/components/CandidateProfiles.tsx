import { useState, useMemo } from 'react';
import { Search, Download, Briefcase, Mail, Phone, Award, CheckCircle, Code } from 'lucide-react';
import { Candidate } from '../types';
import { motion } from 'motion/react';

interface CandidateProfilesProps {
  candidates: Candidate[];
}

export default function CandidateProfiles({ candidates }: CandidateProfilesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('Tous');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Derive unique skills across all candidates for quick filtering
  const allSkills = useMemo(() => {
    const skillsSet = new Set<string>();
    candidates.forEach((cand) => cand.skills.forEach((skill) => skillsSet.add(skill)));
    return ['Tous', ...Array.from(skillsSet)];
  }, [candidates]);

  // Handle simulated CV file download
  const handleDownloadCV = (candidate: Candidate) => {
    setDownloadingId(candidate.id);
    
    setTimeout(() => {
      // Simulate file download by creating a virtual text file
      const element = document.createElement('a');
      const fileContent = `
========================================
CURRICULUM VITAE - CONNECT RH
========================================
NOM COMPLET: ${candidate.fullName}
POSTE VISÉ: ${candidate.title}
EXPÉRIENCE: ${candidate.experienceYears} ans
EMAIL: ${candidate.email}
TÉLÉPHONE: ${candidate.phone}

RÉSUMÉ PROFESSIONNEL:
${candidate.summary}

COMPÉTENCES CLÉS:
${candidate.skills.join(', ')}

EXPÉRIENCES PROFESSIONNELLES:
${candidate.experiences
  .map(
    (exp) => `
- ${exp.role} chez ${exp.company} (${exp.period})
  Detail: ${exp.description}`
  )
  .join('\n')}

----------------------------------------
Document généré via la plateforme ConnectRH.
      `;
      const file = new Blob([fileContent], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = candidate.cvFileName.replace('.pdf', '.txt'); // download as text for instant simulation in sandbox
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      setDownloadingId(null);
    }, 900);
  };

  // Filter candidates based on search terms and selected skill category
  const filteredCandidates = useMemo(() => {
    return candidates.filter((cand) => {
      const matchesSearch =
        cand.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cand.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cand.summary.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSkill = selectedSkill === 'Tous' || cand.skills.includes(selectedSkill);

      return matchesSearch && matchesSkill;
    });
  }, [candidates, searchTerm, selectedSkill]);

  return (
    <div className="space-y-6" id="candidates-section">
      {/* Header Area */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight" id="candidates-main-title">
          Pool de Talents ConnectRH
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Découvrez les profils de candidats exceptionnels prêts à rejoindre vos équipes. Recherchez par compétence ou expérience.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/85 shadow-xs flex flex-col md:flex-row gap-4" id="candidates-filter-bar">
        {/* Search */}
        <div className="relative flex-1" id="candidates-search-wrapper">
          <Search className="absolute left-3.5 top-3.5 text-slate-400 w-45 h-4.5 pointer-events-none" />
          <input
            id="candidate-search-input"
            type="text"
            placeholder="Rechercher un candidat par nom, titre du poste, mot-clé..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none transition-all text-xs text-slate-800"
          />
        </div>

        {/* Category Skill Select */}
        <div className="flex items-center gap-2" id="candidates-skill-filter-wrapper">
          <span className="text-xs font-semibold text-slate-500 shrink-0 hidden sm:inline">Compétence :</span>
          <select
            id="candidate-skill-select"
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all cursor-pointer"
          >
            {allSkills.map((skill) => (
              <option key={skill} value={skill}>
                {skill === 'Tous' ? 'Toutes les compétences' : skill}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid listing */}
      {filteredCandidates.length > 0 ? (
        <div className="space-y-6" id="candidates-list-grid">
          {filteredCandidates.map((cand, index) => (
            <motion.div
              key={cand.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.4) }}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs relative overflow-hidden group"
              id={`candidate-card-${cand.id}`}
            >
              {/* Profile card layout divider */}
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Visual Identity section */}
                <div className="flex items-start md:items-center lg:items-start gap-4 shrink-0 lg:w-64 border-b lg:border-b-0 lg:border-r border-slate-100 pb-4 lg:pb-0 lg:pr-6" id={`candidate-profile-left-${cand.id}`}>
                  {/* Photo Replacement Initials */}
                  <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-sans font-extrabold text-xl shadow-xs" id={`candidate-avatar-${cand.id}`}>
                    {cand.avatar}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-800 leading-tight" id={`candidate-name-${cand.id}`}>
                      {cand.fullName}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 mt-1 leading-snug">{cand.title}</p>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-2" id={`cand-experience-badge-${cand.id}`}>
                      <Award className="w-3.5 h-3.5 text-blue-500" />
                      <span>{cand.experienceYears} ans d'expérience</span>
                    </div>

                    {/* Contacts info */}
                    <div className="mt-3 space-y-1 text-[11px] text-slate-500" id={`cand-contacts-list-${cand.id}`}>
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span className="truncate max-w-[160px]">{cand.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{cand.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right central content */}
                <div className="flex-1 space-y-4" id={`candidate-profile-right-${cand.id}`}>
                  {/* Summary */}
                  <div className="space-y-1" id={`cand-summary-box-${cand.id}`}>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aperçu professionnel</h4>
                    <p className="text-xs text-slate-600 leading-relaxed italic">
                      "{cand.summary}"
                    </p>
                  </div>

                  {/* Skills lists */}
                  <div className="space-y-1" id={`cand-skills-box-${cand.id}`}>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Compétences maitrisées</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cand.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-slate-50 text-slate-700 text-xs font-medium rounded-lg border border-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience history timeline */}
                  <div className="space-y-1.5 pt-1" id={`cand-history-box-${cand.id}`}>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-100">
                      Parcours & Expérience professionnelle ({cand.experiences.length})
                    </h4>
                    <div className="space-y-3 pt-2">
                      {cand.experiences.map((exp, expIdx) => (
                        <div key={expIdx} className="relative pl-4 border-l-2 border-slate-200 space-y-0.5 text-xs text-slate-600">
                          <div className="absolute w-2 h-2 rounded-full bg-blue-500 -left-[5px] top-[4px]" />
                          <div className="flex flex-wrap items-center justify-between gap-x-2">
                            <span className="font-bold text-slate-800">{exp.role}</span>
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md font-medium">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-slate-500 font-semibold text-[11px]">{exp.company}</p>
                          <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CV download row */}
                  <div className="border-t border-slate-100 pt-4 flex items-center justify-between" id={`cand-action-row-${cand.id}`}>
                    <span className="text-[11px] font-mono text-slate-400 max-sm:hidden">
                      {cand.cvFileName}
                    </span>
                    <button
                      onClick={() => handleDownloadCV(cand)}
                      disabled={downloadingId !== null}
                      className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-200 flex items-center gap-1.5 ${
                        downloadingId === cand.id
                          ? 'bg-blue-50 text-blue-600 border-blue-100 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600 shadow-3xs'
                      }`}
                      id={`cand-download-btn-${cand.id}`}
                    >
                      {downloadingId === cand.id ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                          Génération du CV...
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          Télécharger le CV complet
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center" id="no-candidates-found">
          <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800">Aucun candidat ne correspond</h3>
          <p className="text-slate-500 text-sm mt-1">
            Modifiez vos mots-clés ou votre sélection de compétences pour élargir les résultats.
          </p>
        </div>
      )}
    </div>
  );
}
