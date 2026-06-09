export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string; // Tailwinds background/text class combination can also be computed
  location: string;
  type: 'CDI' | 'CDD' | 'Alternance' | 'Stage' | 'Freelance';
  salary: string;
  experience: string;
  postedDate: string;
  description: string;
  skills: string[];
  companyDesc: string;
}

export interface Candidate {
  id: string;
  fullName: string;
  avatar: string; // SVG initials or URL
  title: string;
  email: string;
  phone: string;
  experienceYears: number;
  skills: string[];
  experiences: {
    role: string;
    company: string;
    period: string;
    description: string;
  }[];
  cvFileName: string;
  summary: string;
}

export type ApplicationStatus = 'Nouveau' | 'En cours' | 'Retenu' | 'Refusé';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  candidateCvName: string;
  candidateMessage: string;
  status: ApplicationStatus;
  appliedDate: string;
}
