import { useState, useRef, DragEvent, ChangeEvent, FormEvent } from 'react';
import { User, Mail, Phone, FileText, Send, CheckCircle, ArrowLeft, Upload, X } from 'lucide-react';
import { Job, Application } from '../types';

interface ApplicationFormProps {
  job: Job;
  onBackToDetail: () => void;
  onSubmitSuccess: (application: Omit<Application, 'id' | 'appliedDate' | 'status'>) => void;
}

export default function ApplicationForm({ job, onBackToDetail, onSubmitSuccess }: ApplicationFormProps) {
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    `Bonjour,\n\nJe souhaite soumettre ma candidature pour le poste de ${job.title} au sein de ${job.company}. ` +
    `Mon expérience et mon vif intérêt pour votre domaine d'activité font de moi un candidat particulièrement motivé.\n\n` +
    `Je reste disponible pour tout entretien afin de vous détailler mon parcours.\n\nCordialement.`
  );
  
  // CV File upload state
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  
  // Validation errors
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    cv?: string;
  }>({});

  // Success state handler locally managed before giving back to parent
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Validate fields on submit
  const validateForm = (): boolean => {
    const tempErrors: typeof errors = {};
    let isValid = true;

    if (!name.trim()) {
      tempErrors.name = 'Le nom complet est obligatoire.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = "L'adresse email est obligatoire.";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "L'adresse email n'est pas valide (ex: jean@compte.fr).";
      isValid = false;
    }

    const phoneRegex = /^(?:(?:\+|00)33|0)[1-9](?:[\s.-]*\d{2}){4}$/; // French format check as fallback
    if (!phone.trim()) {
      tempErrors.phone = 'Le numéro de téléphone est obligatoire.';
      isValid = false;
    } else if (phone.length < 8) {
      tempErrors.phone = 'Le numéro de téléphone semble trop court.';
      isValid = false;
    }

    if (!cvFile) {
      tempErrors.cv = 'Le téléversement de votre CV au format PDF ou Word est obligatoire.';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Drag and drop handlers
  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const fileType = file.name.split('.').pop()?.toLowerCase();
      if (fileType === 'pdf' || fileType === 'doc' || fileType === 'docx') {
        setCvFile(file);
        // Clear previous error
        setErrors((prev) => ({ ...prev, cv: undefined }));
      } else {
        setErrors((prev) => ({
          ...prev,
          cv: 'Seuls les fichiers PDF, DOC et DOCX sont acceptés.'
        }));
      }
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFile(e.target.files[0]);
      // Clear previous error
      setErrors((prev) => ({ ...prev, cv: undefined }));
    }
  };

  const removeFile = () => {
    setCvFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm() && cvFile) {
      onSubmitSuccess({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        candidateName: name,
        candidateEmail: email,
        candidatePhone: phone,
        candidateCvName: cvFile.name,
        candidateMessage: message
      });
      setSubmitted(true);
    }
  };

  const onDragButtonClick = () => {
    fileInputRef.current?.click();
  };

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200/80 rounded-2xl p-8 md:p-12 text-center shadow-xs max-w-xl mx-auto space-y-6" id="success-screen">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-3xs" id="success-animated-icon">
          <CheckCircle className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight" id="success-title">
            Candidature Envoyée !
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed" id="success-desc">
            Merci <strong>{name}</strong> ! Votre candidature pour l'offre{' '}
            <strong className="text-slate-700">{job.title}</strong> chez{' '}
            <strong className="text-slate-700">{job.company}</strong> a bien été enregistrée avec succès.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl text-left text-xs text-slate-600 space-y-2" id="success-summary-box">
          <p className="font-bold text-slate-700 text-sm mb-1.5 border-b border-slate-200/50 pb-1">Récapitulatif de votre profil :</p>
          <p><strong>Email :</strong> {email}</p>
          <p><strong>Téléphone :</strong> {phone}</p>
          <p><strong>Fichier CV :</strong> {cvFile?.name}</p>
        </div>

        <p className="text-xs text-slate-400">
          Un email automatique de confirmation vient de vous être envoyé. Notre service des ressources humaines examinera vos compétences et se mettra en contact avec vous dans les plus brefs délais. Vous pouvez également simuler les actions RH dans l'onglet <strong>Tableau de bord RH</strong> de la barre nav.
        </p>

        <div className="pt-2 flex justify-center gap-3">
          <button
            onClick={onBackToDetail}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 transition-colors"
            id="back-details-success-btn"
          >
            Retour au poste
          </button>
          <button
            onClick={onBackToDetail} // Simple bypass, returning to details then back to generic dashboard in app level is easily managed
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-3xs transition-colors"
            id="back-jobs-success-btn"
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-xs space-y-6" id="apply-form-component">
      {/* Return header control */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4" id="form-header-area">
        <button
          onClick={onBackToDetail}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-xs font-semibold"
          id="back-from-form-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </button>
        <div className="text-right">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Formulaire de candidature</span>
          <span className="text-xs font-bold text-blue-600 truncate max-w-[200px] block" id="apply-for-tag">{job.title}</span>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight" id="apply-main-heading">
          Rejoindre {job.company}
        </h2>
        <p className="text-slate-500 text-xs">
          Veuillez remplir l'ensemble des champs du formulaire pour transmettre vos motivations et votre curriculum vitæ à l'équipe RH.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" id="candidature-form">
        {/* Full Name field */}
        <div className="space-y-1.5" id="field-name-container">
          <label htmlFor="input-name" className="text-xs font-bold text-slate-700 block">
            Nom et prénom <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
            <input
              id="input-name"
              type="text"
              placeholder="Ex: Jean Dupont"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all ${
                errors.name ? 'border-rose-400 ring-2 ring-rose-50' : 'border-slate-200 focus:border-blue-500'
              }`}
            />
          </div>
          {errors.name && <p className="text-rose-500 text-[10px] font-semibold mt-1">{errors.name}</p>}
        </div>

        {/* Email & Phone grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="fields-contact-grid">
          {/* Email field */}
          <div className="space-y-1.5" id="field-email-container">
            <label htmlFor="input-email" className="text-xs font-bold text-slate-700 block">
              Adresse email <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
              <input
                id="input-email"
                type="text"
                placeholder="Ex: jean.dupont@gmail.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all ${
                  errors.email ? 'border-rose-400 ring-2 ring-rose-50' : 'border-slate-200 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.email && <p className="text-rose-500 text-[10px] font-semibold mt-1">{errors.email}</p>}
          </div>

          {/* Phone field */}
          <div className="space-y-1.5" id="field-phone-container">
            <label htmlFor="input-phone" className="text-xs font-bold text-slate-700 block">
              Numéro de téléphone <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
              <input
                id="input-phone"
                type="tel"
                placeholder="Ex: 06 12 34 56 78"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all ${
                  errors.phone ? 'border-rose-400 ring-2 ring-rose-50' : 'border-slate-200 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.phone && <p className="text-rose-500 text-[10px] font-semibold mt-1">{errors.phone}</p>}
          </div>
        </div>

        {/* Drag and Drop CV File selector */}
        <div className="space-y-1.5" id="field-cv-container">
          <label className="text-xs font-bold text-slate-700 block">
            Votre Curriculum Vitæ (CV) <span className="text-rose-500">*</span>
          </label>
          <input
            id="native-cv-input"
            type="file"
            ref={fileInputRef}
            onChange={handleFileInput}
            accept=".pdf,.doc,.docx"
            className="hidden"
          />

          <div
            id="drag-drop-zone"
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={onDragButtonClick}
            className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center ${
              isDragActive
                ? 'border-blue-500 bg-blue-50/50'
                : cvFile
                ? 'border-emerald-300 bg-emerald-50/10'
                : errors.cv
                ? 'border-rose-400 bg-rose-50/10'
                : 'border-slate-300 hover:border-blue-400 bg-slate-50/50 hover:bg-slate-50'
            }`}
          >
            {cvFile ? (
              <div className="space-y-2 w-full" id="uploaded-file-details">
                <div className="flex items-center justify-center gap-1.5 text-emerald-600 font-semibold text-xs">
                  <CheckCircle className="w-5 h-5" />
                  <span>CV Enregistré avec succès</span>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-2.5 flex items-center justify-between max-w-sm mx-auto shadow-3xs" id="file-title-badge">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-5 h-5 text-blue-500 shrink-0" />
                    <span className="text-xs font-semibold text-slate-700 truncate">{cvFile.name}</span>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      ({(cvFile.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile();
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                    title="Supprimer"
                    id="remove-cv-btn"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2" id="placeholder-drag">
                <div className="w-10 h-10 bg-slate-200/50 text-slate-500 rounded-full flex items-center justify-center mx-auto" id="upload-svg-wrapper">
                  <Upload className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-700">
                    Glisser-déposer votre CV ici, ou <span className="text-blue-600 underline">parcourir</span>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Formats acceptés : PDF, DOC, DOCX. Taille max 10 Mo.
                  </p>
                </div>
              </div>
            )}
          </div>
          {errors.cv && <p className="text-rose-500 text-[10px] font-semibold mt-1">{errors.cv}</p>}
        </div>

        {/* Message field */}
        <div className="space-y-1.5" id="field-msg-container">
          <label htmlFor="input-message" className="text-xs font-bold text-slate-700 block">
            Lettre d'accompagnement / Message d'introduction
          </label>
          <textarea
            id="input-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-y font-sans"
            placeholder="Exprimez vos motivations, vos accomplissements et ce que vous pouvez apporter à l'entreprise..."
          />
        </div>

        {/* Action Button Controls */}
        <div className="border-t border-slate-100 pt-5 flex items-center justify-end gap-3" id="form-action-row">
          <button
            type="button"
            onClick={onBackToDetail}
            className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl transition-all"
            id="cancel-apply-btn"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5"
            id="submit-apply-btn"
          >
            <Send className="w-4 h-4" />
            Transmettre ma candidature
          </button>
        </div>
      </form>
    </div>
  );
}
