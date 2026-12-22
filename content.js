// Modifiez ces données pour personnaliser le portfolio.
const cv = {
  name: "Thaïs Valade",
  title: "Cheffe de projet IT & Innovation",
  location: "Toulouse, France",
  email: "thais.valade@gmail.com",
  linkedin: "https://www.linkedin.com/in/thais-valade/",
  photo: "", // Chemin relatif facultatif, par exemple "portrait.jpg"
  intro: "À la croisée de l’ingénierie des solutions, de la Data et de l’intelligence artificielle, je coordonne des projets technologiques à forte valeur ajoutée.",
  about: [
    "Professionnelle de l’IT, je possède une solide expertise technique en Data et en environnement Splunk. Mon parcours m’a amenée à travailler à l’interface des équipes métiers, techniques et opérationnelles.",
    "Je combine conception de solutions, intégration de données, gouvernance applicative et pilotage de projets. Je m’investis également dans les initiatives d’innovation liées à l’IA générative, à l’automatisation et à l’amélioration des processus."
  ],
  objective: "Mettre ma double culture technique et fonctionnelle au service de projets IT à forte valeur ajoutée.",
  experience: [
    { company: "CGI · Environnement Airbus", period: "Février 2023 – Aujourd’hui", roles: [
      { title: "Initiatrice et pilote · Innovation & IA", period: "Depuis octobre 2026 · Mission transverse", duties: ["Pilotage d’une plateforme interne d’expérimentation en IA générative.", "Cadrage des cas d’usage et coordination de 7 contributeurs.", "Suivi des preuves de concept, démonstrations et rédaction du dossier CIR."] },
      { title: "Business Solution Analyst · Airbus GMS", period: "Depuis mai 2025", duties: ["Coordination opérationnelle d’un portefeuille d’environ 80 applications.", "Recueil des besoins, spécifications et intégration de sources de données.", "Suivi des priorités et coordination des équipes métiers et techniques.", "Contribution à la transformation du modèle de delivery auprès d’environ 20 consultants."] },
      { title: "Technical Leader · Airbus", period: "Février 2025 – Mai 2025", duties: ["Audit applicatif, priorisation des optimisations et contribution à la feuille de route.", "Accompagnement technique d’un développeur junior."] },
      { title: "Business Relationship Manager · Airbus", period: "Septembre 2024 – Février 2025", duties: ["Coordination de l’intégration d’applications et suivi des indicateurs de performance.", "Interface entre les interlocuteurs métiers et techniques."] },
      { title: "Consultante Splunk · Airbus", period: "Mai 2023 – Septembre 2024", duties: ["Administration et développement de solutions et tableaux de bord Splunk.", "Support technique de niveau 3 et optimisation des traitements de données."] },
      { title: "Projet de migration d’infrastructure", period: "Février 2023 – Mai 2023", duties: ["Contribution à la migration et à la validation d’environnements Windows Server."] }
    ] },
    { company: "SPARTEARTH", period: "Janvier 2022 – Février 2023", roles: [
      { title: "Consultante Data & Splunk · Airbus", period: "Janvier 2022 – Février 2023", duties: ["Administration et exploitation de plateformes Splunk.", "Développement de recherches, tableaux de bord et solutions de supervision."] },
      { title: "Mission Kontron Transportation", period: "Juin 2021 – Août 2021", duties: ["Analyse de données financières du Grand Paris Express et création d’un simulateur Excel/VBA."] },
      { title: "Développeuse Full Stack · Les Cafés de Mélodies", period: "Avril 2021 – Juin 2021", duties: ["Développement et évolution d’une solution web."] }
    ] }
  ],
  projects: [
    { title: "Diagnostic distribué Splunk", period: "CIR · 2024", description: "Conception et développement autonomes d’une solution de diagnostic des configurations distribuées. Mise en production d’un outil utilisé par les équipes opérationnelles à grande échelle.", tags: ["Splunk", "Batch", "JSON", "SPL"] },
    { title: "Consolidation de données événementielles", period: "CIR · 2023", description: "Conception d’une architecture de traitement en plusieurs étapes pour consolider des données JSON hétérogènes et alimenter des tableaux de bord multi-sources.", tags: ["Splunk", "SPL", "JSON", "Data"] }
  ],
  education: [
    { title: "Titre professionnel · Développeur d’applications (niveau 6)", school: "Adrar", period: "2020" },
    { title: "Formation Webmaster / Webdesigner", school: "EM WEB", period: "2017 – 2020" },
    { title: "Licence de Psychologie", school: "Université Toulouse", period: "2014 – 2017" },
    { title: "PACES · Études de santé", school: "Université Toulouse", period: "2011 – 2014" }
  ],
  certifications: [
    { title: "Gestion de projet & agilité", items: ["PSPO I · 2025", "PSM I · 2025", "Gestion de projet Agile (RS5487) · 2025", "SAFe Product Owner / Product Manager · 2024"] },
    { title: "Expertise Splunk", items: ["Splunk Certified System Administrator · 2023", "Splunk Certified Data Administrator · 2023", "Splunk Core Certified Power User · 2020", "Splunk Accredited Sales Engineer I · 2020"] },
    { title: "Management & sensibilisation", items: ["Manager les équipes et développer l’efficacité collective (RS6626) · 2026", "SecNum · Sensibilisation RGPD · H0B0"] }
  ],
  skills: [
    { title: "Pilotage & coordination", items: ["Cadrage de projets", "Planification", "Reporting", "Gouvernance applicative", "Coordination d’équipes"] },
    { title: "Solutions & Data", items: ["Analyse des besoins", "Spécifications", "Intégration de données", "Automatisation"] },
    { title: "Splunk", items: ["Administration", "SPL", "Dashboarding", "Parsing", "Indexation"] },
    { title: "Innovation & IA", items: ["IA générative", "LLM", "POC", "Cas d’usage", "R&D / CIR"] },
    { title: "Technologies & outils", items: ["JavaScript", "HTML / CSS", "Python", "SQL", "Bash", "JSON", "VBA", "Git", "ServiceNow", "Jira", "Confluence", "Excel"] }
  ],
  languages: "Français · Langue maternelle     /     Anglais · Courant professionnel, TOEIC 920/990"
};
