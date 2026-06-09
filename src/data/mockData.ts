import { Job, Candidate, Application } from '../types';

export const mockJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Développeur Full-Stack React / Node.js',
    company: 'TechNovation',
    logo: 'bg-blue-600 text-white',
    location: 'Paris (75) - Hybride',
    type: 'CDI',
    salary: '45k€ - 55k€ / an',
    experience: '2-3 ans',
    postedDate: 'Il y a 2 jours',
    description: "Nous recherchons un(e) Développeur(euse) Full-Stack pour rejoindre notre équipe produit en pleine croissance. Vous participerez activement au développement de nos applications web innovantes, de l'implémentation de fonctionnalités interactives côté client à la conception de bases de données et d'API performantes côté serveur.",
    skills: ['React', 'Node.js', 'Express', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    companyDesc: 'TechNovation est une entreprise leader dans la transition numérique des PME européennes. Fondée en 2018, nous développons des outils SaaS simples et connectés.'
  },
  {
    id: 'job-2',
    title: 'Product Designer UI / UX',
    company: 'CréaStudio',
    logo: 'bg-purple-600 text-white',
    location: 'Lyon (69) - Télétravail partiel',
    type: 'CDI',
    salary: '40k€ - 48k€ / an',
    experience: '3 ans et +',
    postedDate: 'Il y a 4 jours',
    description: "Au sein de notre équipe de design, vous serez le garant de l'expérience utilisateur de nos clients. Vos missions consisteront à mener des recherches utilisateurs, prototyper des parcours fluides, concevoir des interfaces soignées sous Figma et collaborer étroitement avec les équipes de développement pour l'intégration.",
    skills: ['Figma', 'UI/UX Design', 'User Research', 'Prototypage', 'Wireframing', 'Design System'],
    companyDesc: 'CréaStudio est une agence créative spécialisée dans la conception d\'applications mobiles et web haut de gamme pour des marques de renom international.'
  },
  {
    id: 'job-3',
    title: 'Chef de Projet Digital & Marketing',
    company: 'OctoMedia',
    logo: 'bg-emerald-600 text-white',
    location: 'Bordeaux (33) - Sur site',
    type: 'CDD',
    salary: '35k€ - 42k€ / an',
    experience: '1-2 ans',
    postedDate: 'Il y a 1 semaine',
    description: "Dans le cadre d'un surcroît d'activité, nous recherchons un Chef de Projet Digital dynamique pour une mission de 12 mois. Vous piloterez le déploiement des campagnes d'acquisition, gérerez le planning éditorial sur les réseaux sociaux, analyserez les performances SEO/SEA et coordonnerez les prestataires externes.",
    skills: ['Gestion de projet', 'SEO / SEA', 'Google Analytics', 'Social Media', 'Copywriting'],
    companyDesc: 'OctoMedia accompagne les marques du secteur de la mode et de l\'art de vivre dans leur stratégie de communication digitale globale.'
  },
  {
    id: 'job-4',
    title: 'Ingénieur Cloud & DevOps',
    company: 'SkyData',
    logo: 'bg-sky-600 text-white',
    location: 'Nantes (44) - Full Remote',
    type: 'CDI',
    salary: '55k€ - 68k€ / an',
    experience: '5 ans et +',
    postedDate: 'La semaine dernière',
    description: "Nous recherchons un Ingénieur DevOps expérimenté pour automatiser et sécuriser nos infrastructures Cloud AWS. Votre rôle sera crucial pour concevoir nos pipelines CI/CD, gérer l'orchestration Kubernetes, monitorer les performances globales et optimiser les coûts d'infrastructure.",
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'Linux', 'Ansible'],
    companyDesc: 'SkyData est un hébergeur cloud souverain sécurisé spécialisé dans le traitement de données médicales et financières d\'envergure.'
  },
  {
    id: 'job-5',
    title: 'Développeur Front-End React (Alternance)',
    company: 'AppFactory',
    logo: 'bg-amber-600 text-white',
    location: 'Marseille (13) - Hybride',
    type: 'Alternance',
    salary: 'Selon barème légal',
    experience: 'Débutant accepté',
    postedDate: 'Il y a 3 jours',
    description: "Tu cherches une alternance passionnante pour ton Master ou ta Licence Pro ? rejoins AppFactory ! Accompagné(e) par un tuteur senior bienveillant, tu contribueras directement à l'évolution de nos applications internes en React et Tailwind CSS. Tu découvriras les meilleures pratiques du développement agile.",
    skills: ['React', 'JavaScript', 'HTML5 & CSS3', 'Git', 'Tailwind CSS'],
    companyDesc: 'AppFactory est une pépinière de talents technologiques qui conçoit des micro-applications de divertissement et de productivité grand public.'
  },
  {
    id: 'job-6',
    title: 'Stagiaire Rédacteur SEO & Content Manager',
    company: 'Zenith SEO',
    logo: 'bg-indigo-600 text-white',
    location: 'Lille (59) - Sur site',
    type: 'Stage',
    salary: 'Gratification légale',
    experience: 'Étudiant',
    postedDate: 'La semaine dernière',
    description: "Sous la supervision de notre Responsable Éditorial, tu seras en charge de rédiger des articles optimisés SEO sur des thématiques variées pour nos blogs partenaires. Tu feras de la recherche de mots-clés, de l'optimisation sémantique, et de la mise en page de contenus sous WordPress.",
    skills: ['Rédaction web', 'SEO', 'WordPress', 'Français irréprochable', 'Curiosité'],
    companyDesc: 'Zenith SEO est un collectif indépendant de consultant en référencement naturel aidant les commerçants locaux à se faire connaître.'
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: 'cand-1',
    fullName: 'Thomas Martin',
    title: 'Développeur Front-End React Senior',
    avatar: 'TM',
    email: 'thomas.martin@email.com',
    phone: '06 12 34 56 78',
    experienceYears: 6,
    skills: ['React', 'TypeScript', 'Redux', 'Tailwind CSS', 'Next.js', 'Jest', 'Git'],
    summary: 'Développeur passionné par la création d\'interfaces web fluides, ergonomiques et sémantiques. 6 années d\'expérience dans des environnements agiles SaaS et E-commerce. Force de proposition et axé sur la performance des sites.',
    experiences: [
      {
        role: 'Lead Développeur React',
        company: 'WebSphere SAS',
        period: '2022 - Présent',
        description: 'Supervision technique du développement du nouveau portail B2B. Migration réussie de l\'application vers Next.js et Tailwind CSS (amélioration du score Lighthouse de 40% sur mobile). Mentorat de deux développeurs juniors.'
      },
      {
        role: 'Développeur Front-End React',
        company: 'NetE-com',
        period: '2020 - 2022',
        description: 'Conception de modules interactifs d\'achat pour des paniers complexes. Collaboration active avec les designers UX pour traduire les maquettes Figma en composants React réutilisables.'
      }
    ],
    cvFileName: 'CV_Thomas_Martin_Frontend_Senior.pdf'
  },
  {
    id: 'cand-2',
    fullName: 'Sophie Dubois',
    title: 'UI / UX Designer & Interactive App Designer',
    avatar: 'SD',
    email: 'sophie.dubois@design.fr',
    phone: '06 98 76 54 32',
    experienceYears: 4,
    skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Wireframing', 'Prototypage', 'Design System'],
    summary: 'Designer centrée sur l\'humain. Je cherche à résoudre des problèmes complexes d\'expérience utilisateur par le biais d\'interfaces visuellement saisissantes et d\'interactions intuitives et mémorables.',
    experiences: [
      {
        role: 'Designer UI/UX Senior',
        company: 'InnoCreative Agency',
        period: '2021 - Présent',
        description: 'Responsable du design de 3 applications mobiles à fort trafic. Création et maintenance d\'un design system unifié ayant fait gagner 30% de temps d\'intégration aux équipes de dev.'
      },
      {
        role: 'Designer UX Junior',
        company: 'StartApp Lyon',
        period: '2019 - 2021',
        description: 'Immersion terrain, animation d\'ateliers de co-conception avec les utilisateurs cibles, élaboration des personas et parcours utilisateurs sur de l\'e-commerce de proximité.'
      }
    ],
    cvFileName: 'CV_Sophie_Dubois_UXUI_Designer.pdf'
  },
  {
    id: 'cand-3',
    fullName: 'Alexandre Chevalier',
    title: 'Ingénieur DevOps & Architecte Cloud AWS',
    avatar: 'AC',
    email: 'alex.chevalier@tech-cloud.com',
    phone: '07 55 44 33 22',
    experienceYears: 5,
    skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD GitLab', 'Python', 'Linux'],
    summary: 'Spécialiste de la mise en place d\'infrastructures hautement disponibles, scalables et sécurisées. Convaincu que l\'automatisation rigoureuse est la clé du succès technique d\'une organisation moderne.',
    experiences: [
      {
        role: 'Ingénieur Cloud & DevOps',
        company: 'CloudScale France',
        period: '2022 - Présent',
        description: 'Refonte complète et migration des clusters Kubernetes de production vers AWS EKS. Réduction de la facture cloud annuelle de 25% grâce à l\'optimisation des instances spot.'
      },
      {
        role: 'Administrateur Systèmes & Intégrateur DevOps',
        company: 'InfraSolution Corp',
        period: '2018 - 2022',
        description: 'Mise en place de la chaîne de déploiement continu automatisée. Gestion des déploiements quotidiens sans interruption de service pour 15 microservices.'
      }
    ],
    cvFileName: 'CV_Alexandre_Chevalier_DevOps_Cloud.pdf'
  },
  {
    id: 'cand-4',
    fullName: 'Émilie Bernard',
    title: 'Développeuse Web Junior',
    avatar: 'EB',
    email: 'emilie.bernard@outlook.fr',
    phone: '06 44 88 12 99',
    experienceYears: 1,
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'SQL', 'Node.js'],
    summary: 'Récemment diplômée d\'un bac+3 en Développement d\'Applications Web. Rigoureuse, curieuse d\'apprendre et très motivée à travailler au sein d\'équipes pluridisciplinaires et collaboratives.',
    experiences: [
      {
        role: 'Stagiaire Développeuse Front-end',
        company: 'PixelCorp',
        period: '6 mois en 2023',
        description: 'Développement de pages promotionnelles responsives pour des lancements de produits. Intégration conforme aux critères d\'accessibilité WCAG.'
      }
    ],
    cvFileName: 'CV_Emilie_Bernard_Dev_Web.pdf'
  }
];

export const mockInitialApplications: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Développeur Full-Stack React / Node.js',
    company: 'TechNovation',
    candidateName: 'Thomas Martin',
    candidateEmail: 'thomas.martin@email.com',
    candidatePhone: '06 12 34 56 78',
    candidateCvName: 'CV_Thomas_Martin_Frontend_Senior.pdf',
    candidateMessage: 'Bonjour,\n\nJe suis particulièrement intéressé par votre opportunité de Développeur Full-Stack chez TechNovation. Mes compétences en React, JavaScript et Node.js correspondent parfaitement à votre recherche. Je serais ravi de vous exprimer ma motivation de vive voix.\n\nCordialement,\nThomas Martin',
    status: 'En cours',
    appliedDate: '2026-06-07'
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    jobTitle: 'Product Designer UI / UX',
    company: 'CréaStudio',
    candidateName: 'Sophie Dubois',
    candidateEmail: 'sophie.dubois@design.fr',
    candidatePhone: '06 98 76 54 32',
    candidateCvName: 'CV_Sophie_Dubois_UXUI_Designer.pdf',
    candidateMessage: 'Bonjour l\'équipe CréaStudio !\n\nEn tant que Designer UI/UX passionnée, j\'adore concevoir des systèmes de design ergonomiques et fonctionnels. Votre agence bénéficie d\'une excellente réputation et je souhaite mettre mon énergie au service de vos prochains défis créatifs.\n\nBien cordialement,\nSophie Dubois',
    status: 'Nouveau',
    appliedDate: '2026-06-08'
  },
  {
    id: 'app-3',
    jobId: 'job-4',
    jobTitle: 'Ingénieur Cloud & DevOps',
    company: 'SkyData',
    candidateName: 'Alexandre Chevalier',
    candidateEmail: 'alex.chevalier@tech-cloud.com',
    candidatePhone: '07 55 44 33 22',
    candidateCvName: 'CV_Alexandre_Chevalier_DevOps_Cloud.pdf',
    candidateMessage: 'Bonjour,\n\nAyant une forte expertise sur Kubernetes et AWS, je postule avec enthousiasme à votre poste de DevOps Engineer. La dimension de sécurité des données de santé chez SkyData m\'inspire particulièrement.\n\nRespectueusement,\nAlexandre Chevalier',
    status: 'Retenu',
    appliedDate: '2026-06-05'
  }
];
