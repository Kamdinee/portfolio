import React, { createContext, useEffect, useState } from "react";

export const LanguageContext = createContext();

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") return saved;
  } catch (e) {
    /* localStorage indisponible */
  }
  return "fr";
};

const translations = {
  en: {
    "nav.about": "About",
    "nav.degrees": "Degrees",
    "nav.experience": "Experience",
    "nav.projects": "Projects",

    "intro.et": "and i code sometimes.",
    "intro.desc":
      "I'm a third-year Computer Science student (BUT) at IUT Nancy-Charlemagne, France. Passionate about creating clean, minimalist, and visually appealing websites that combine design and functionality to deliver great user experiences.",

    "about.title": "About",
    "about.p1.1": "I am a ",
    "about.p1.bold1": "third-year BUT Computer Science student (DWM track)",
    "about.p1.2":
      " at IUT Nancy-Charlemagne. I am looking for a ",
    "about.p1.bold2": "12-week end-of-studies internship from April 12, 2027",
    "about.p1.3":
      " around Nancy, in web and mobile development, to contribute to real projects and keep growing as a ",
    "about.p1.bold3": "developer.",
    "about.tech": "Some technologies I have been working with:",
    "about.p2":
      "I have already completed two internships: one in front-end in the space industry, the other in full-stack for a charity. Outside of my studies, I have a strong interest in innovation and astronomy, and I enjoy video games and movies.",

    "degrees.title": "Degrees",
    "deg.iut.title": "Bachelor of Technology in Computer Science (3rd year)",
    "deg.iut.status": "Ongoing",
    "deg.iut.desc": "DWM track — Web & Mobile Development.",
    "deg.iut.date": "Since September 2026",
    "deg.chopin.title": "Advanced Technician's Certificate (BTS SIO)",
    "deg.chopin.status": "Completed",
    "deg.chopin.desc":
      "Computer Services for Organizations — Software Solutions and Business Applications (SLAM).",
    "deg.chopin.date": "From 01/09/2024 to 20/05/2026",
    "deg.idmc.title": "Bachelor's Program (MIASHS)",
    "deg.idmc.status": "Discontinued",
    "deg.idmc.desc":
      "Mathematics and Computer Science Applied to Human and Social Sciences.",
    "deg.idmc.date": "From 13/09/2021 to 05/01/2023",
    "deg.bac.title": "General Baccalaureate",
    "deg.bac.status": "Completed",
    "deg.bac.desc": "Specialization in Mathematics and Life & Earth Sciences.",
    "deg.bac.date": "From 01/09/2018 to 07/07/2021",

    "exp.title": "Experience",
    "exp.yab.title": "Software Developer @",
    "exp.yab.duration": "JANUARY 2026 - FEBRUARY 2026",
    "exp.yab.desc1":
      "Visual and ergonomic evolution of the site using Next.js and Tailwind.",
    "exp.yab.desc2":
      "Set up Docker infrastructure and automated production on Vercel.",
    "exp.yab.desc3":
      "Secured and improved Neon database managed via Prisma ORM.",
    "exp.yab.desc4":
      "Created admin panel, authentication system through Next.js, and email sending via Clerk.",
    "exp.yab.desc5":
      "Created several game modules coded in Python such as Pacman or Tetris.",

    "exp.mir.title": "Software Development Engineer @",
    "exp.mir.duration": "MAY 2025 - JULY 2025",
    "exp.mir.desc1":
      "Developed front-end interfaces and a SSO dashboard using modern tools such as Tailwind and Grafana.",
    "exp.mir.desc2":
      "Implemented API-driven features for dynamic visualization of spatial data captured by the SkyMonitor system.",
    "exp.mir.desc3":
      "Improved the user experience of a specialized observation platform.",
    "exp.mir.desc4":
      "Gained experience with Docker, Laravel, and agile collaboration within a team.",

    "proj.title": "Projects",
    "proj.agora.desc":
      "Application of the AGORA youth club data administration site developed in the 2nd year of BTS.",
    "proj.mir.desc":
      "Customer Dashboard / SSO that displays summary information from their Skymonitor via API.",
    "proj.yab.desc":
      "Improvement and securing of the Yabonlapub charity site, designed to donate advertising revenue to associations.",
    "proj.omo.desc":
      "A weather widget inspired by the game Omori, with dynamic moods where characters react to the weather.",
    "proj.agomob.desc":
      "Mobile application created on mandate from MJC Agora to publish information about games, brands, platforms, genres, and PEGI ratings.",
    "proj.stage.desc":
      "Student/company matching platform dedicated to internship offers, integrating tailored interfaces for each profile.",
    "proj.wp.desc":
      "Development of a portfolio via the WordPress CMS in order to discover its features and ecosystem.",
    "proj.vr.desc":
      "Discovery of virtual reality immersion, structured around choosing an avatar and exploring an interactive world developed for this project.",
    "proj.tp.desc":
      "Completion of various practical exercises on Packet Tracer, bash scripting, rights management, IP addressing plans, and SSH.",
    "links.github": "Source code on GitHub",
    "links.doc": "Documentation",
    "links.open": "Open the project",

    "footer.inspired": "Personal portfolio inspired by",
  },
  fr: {
    "nav.about": "Présentation",
    "nav.degrees": "Formations",
    "nav.experience": "Expériences",
    "nav.projects": "Projets",

    "intro.et": "et je code parfois.",
    "intro.desc":
      "Étudiant en 3ème année de BUT Informatique à l'IUT Nancy-Charlemagne. Passionné par la création de sites propres, minimalistes et soignés, qui allient design et fonctionnalité pour offrir une belle expérience utilisateur.",

    "about.title": "Présentation",
    "about.p1.1": "Je suis étudiant en ",
    "about.p1.bold1": "3ème année de BUT Informatique (parcours DWM)",
    "about.p1.2":
      " à l'IUT Nancy-Charlemagne. Je recherche un ",
    "about.p1.bold2": "stage de fin d'études de 12 semaines à partir du 12 avril 2027",
    "about.p1.3":
      " autour de Nancy, en développement web et mobile, pour contribuer à de vrais projets et progresser en tant que ",
    "about.p1.bold3": "développeur.",
    "about.tech": "Quelques technologies avec lesquelles j'ai travaillé :",
    "about.p2":
      "J'ai déjà réalisé deux stages : l'un en front-end dans le secteur spatial, l'autre en full-stack pour une association. En dehors de mes études, je m'intéresse à l'innovation et à l'astronomie, et j'aime les jeux vidéo et le cinéma.",

    "degrees.title": "Formations",
    "deg.iut.title": "BUT Informatique (3ème année)",
    "deg.iut.status": "En cours",
    "deg.iut.desc": "Parcours DWM — Développement Web et Mobile.",
    "deg.iut.date": "Depuis septembre 2026",
    "deg.chopin.title": "BTS SIO",
    "deg.chopin.status": "Obtenu",
    "deg.chopin.desc":
      "Services Informatiques aux Organisations — option Solutions Logicielles et Applications Métiers (SLAM).",
    "deg.chopin.date": "Du 01/09/2024 au 20/05/2026",
    "deg.idmc.title": "Licence MIASHS",
    "deg.idmc.status": "Interrompue",
    "deg.idmc.desc":
      "Mathématiques et Informatique Appliquées aux Sciences Humaines et Sociales.",
    "deg.idmc.date": "Du 13/09/2021 au 05/01/2023",
    "deg.bac.title": "Baccalauréat Général",
    "deg.bac.status": "Obtenu",
    "deg.bac.desc":
      "Spécialités Mathématiques et Sciences de la Vie et de la Terre (SVT).",
    "deg.bac.date": "Du 01/09/2018 au 07/07/2021",

    "exp.title": "Expériences",
    "exp.yab.title": "Développeur informatique @",
    "exp.yab.duration": "JANVIER 2026 - FÉVRIER 2026",
    "exp.yab.desc1":
      "Évolution visuelle et ergonomique du site en Next.js et Tailwind.",
    "exp.yab.desc2":
      "Mise en place de l'infrastructure Docker et production automatisée sur Vercel.",
    "exp.yab.desc3":
      "Sécurisation et amélioration de la BDD sous Neon gérée via l'ORM Prisma.",
    "exp.yab.desc4":
      "Création d'un panel admin, d'un système d'authentification par Next.js et envoi de mails via Clerk.",
    "exp.yab.desc5":
      "Création de quelques modules de jeux codés en Python comme Pacman ou Tetris.",

    "exp.mir.title": "Ingénieur en Développement Logiciel @",
    "exp.mir.duration": "MAI 2025 - JUILLET 2025",
    "exp.mir.desc1":
      "Développement d'interfaces front-end et d'un tableau de bord SSO avec des outils modernes tels que Tailwind et Grafana.",
    "exp.mir.desc2":
      "Mise en place de fonctionnalités basées sur des API pour la visualisation dynamique de données spatiales capturées par le système SkyMonitor.",
    "exp.mir.desc3":
      "Amélioration de l'expérience utilisateur pour une plateforme d'observation spécialisée.",
    "exp.mir.desc4":
      "Acquisition d'expérience avec Docker, Laravel, et la collaboration agile en équipe.",

    "proj.title": "Projets",
    "proj.agora.desc":
      "Application du site d'administration des données de la MJC AGORA développée en 2ème année de BTS.",
    "proj.mir.desc":
      "Customer Dashboard / SSO qui affiche aux clients des informations récapitulatives de leur Skymonitor via API.",
    "proj.yab.desc":
      "Amélioration et sécurisation du site caritatif Yabonlapub, conçu pour reverser les revenus générés par la publicité à des associations.",
    "proj.omo.desc":
      "Un widget météo inspiré du jeu Omori, avec des humeurs dynamiques où les personnages réagissent à la météo.",
    "proj.agomob.desc":
      "Application mobile créée sur mandat de la MJC Agora pour publier des informations sur les jeux, marques, plateformes, genres et classements PEGI.",
    "proj.stage.desc":
      "Plateforme de mise en relation étudiants/entreprises dédiée aux offres de stage, intégrant des interfaces adaptées à chaque profil.",
    "proj.wp.desc":
      "Développement d'un portfolio via le CMS WordPress dans le but d'en découvrir les fonctionnalités et l'écosystème.",
    "proj.vr.desc":
      "Découverte de l'immersion en réalité virtuelle, structurée autour du choix d'un avatar et de l'exploration d'un monde interactif développé pour ce projet.",
    "proj.tp.desc":
      "Réalisation de différents TP sur Packet Tracer, le scripting bash, la gestion des droits, les plans d'adressage IP et SSH.",
    "links.github": "Code source sur GitHub",
    "links.doc": "Documentation",
    "links.open": "Ouvrir le projet",

    "footer.inspired": "Portfolio personnel inspiré de",
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {
      /* ignore */
    }
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "fr" : "en"));
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
