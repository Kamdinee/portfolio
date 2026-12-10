import React, { createContext } from "react";

// Le site est uniquement en anglais. Les textes restent centralisés ici
// pour pouvoir les modifier facilement.
export const LanguageContext = createContext();

const translations = {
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
};

const t = (key) => translations[key] || key;

export const LanguageProvider = ({ children }) => (
  <LanguageContext.Provider value={{ lang: "en", t }}>{children}</LanguageContext.Provider>
);
