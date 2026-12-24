// Projects shown on the site. Order = display order on the Projects page.
// cover   : main image (in /public/assets). Without one, a generated cover is drawn from `accent`.
// preview : optional GIF / short loop shown over the cover when a card is hovered.
// facts   : short lines shown under the title (role, team...).
// gallery : extra images on the project page, each with a caption.
// pet     : shows the little sleeping cat on the project page.
const projects = [
  {
    slug: "yabonlapub",
    title: "Yabonlapub",
    year: "2026",
    context: "Internship · Full-stack",
    tagline: "A charity website that turns advertising revenue into donations.",
    cover: "/assets/yabonlapub.png",
    accent: "#d64045",
    facts: [
      ["Role", "Full-stack developer intern"],
      ["Team", "Other interns, weekly meeting with the head of the association"],
    ],
    stack: ["Next.js", "Tailwind", "PostgreSQL (Neon)", "Prisma", "NextAuth", "Clerk", "Docker", "Vercel"],
    links: {
      github: "https://github.com/cyrille33000/site-yabonlapub",
      doc: "/assets/yabonlapub.pdf",
    },
    body: [
      "Yabonlapub is a non-profit association that works like an ad network: visitors choose a charity, use the site (small games for now), and all the advertising revenue they generate goes to the charity they picked.",
      "The site had been passed from one intern to the next. I kept the existing stack (Next.js 15, PostgreSQL on Neon through Prisma, Tailwind, NextAuth, Docker, automatic deployments on Vercel) so that whoever comes after me can pick it up without starting over.",
      "Most visitors are on their phone, so my first job was to make the whole site responsive and to improve the existing games. I then rebuilt sign-up and login, with one form per profile (individual, charity, sponsor), hashed passwords and stricter password rules.",
      "I also built an admin panel so the head of the association, who is not technical, can add, edit and delete accounts himself, an about page with a donation module, and password-reset emails with Clerk. The rest of the time went into the bugs he sent me every week.",
      "The work was organised with GitHub, a Trello board and a weekly in-person meeting. The first version of the site is now online.",
    ],
    gallery: [
      { src: "/assets/projects/yabonlapub/signup.jpg", caption: "Sign-up, with one form per type of account" },
      { src: "/assets/projects/yabonlapub/reset.jpg", caption: "Password reset with an emailed code (Clerk)" },
      { src: "/assets/projects/yabonlapub/mobile.jpg", caption: "The games page on mobile, after the responsive rework" },
      { src: "/assets/projects/yabonlapub/admin.jpg", caption: "The admin dashboard" },
    ],
  },
  {
    slug: "miratlas",
    title: "Miratlas",
    year: "2025",
    context: "Internship · Front-end",
    tagline: "A customer dashboard for SkyMonitor, a sky observation system.",
    cover: "/assets/miratlas.png",
    accent: "#8d96a3",
    facts: [
      ["Role", "Front-end developer intern"],
      ["When", "May – July 2025"],
    ],
    stack: ["Laravel", "Tailwind", "Grafana", "Docker", "REST API"],
    links: {
      doc: "/assets/miratlas.pdf",
    },
    body: [
      "Miratlas is a company of about twenty people near Aix-en-Provence. It measures how light travels through the atmosphere (clouds, absorption, turbulence) with SkyMonitors installed around the world, to help communication between the Earth and space.",
      "Customers had a lot of data and two separate sites to read it, each with its own login. My mission was to build a customer dashboard with a single sign-on that brings both together, plus a summary of each customer's SkyMonitor.",
      "I started from wireframes, learned to work with the company's API and tried a cookie-based single sign-on. I then built the interfaces with Tailwind, embedded the Grafana dashboards and displayed the latest images captured by each SkyMonitor.",
      "It was my first experience with Docker, Laravel and an agile team, on a product where the interface had to stay simple for people who mostly want their data.",
    ],
    gallery: [
      { src: "/assets/projects/miratlas/dashboard.jpg", caption: "The customer dashboard: instruments and latest images" },
      { src: "/assets/projects/miratlas/grafana.jpg", caption: "Grafana dashboards for the weather and sky data" },
      { src: "/assets/projects/miratlas/allsky.jpg", caption: "Browsing the all-sky images" },
      { src: "/assets/projects/miratlas/wireframe.jpg", caption: "The first wireframe" },
    ],
  },
  {
    slug: "agora-web",
    title: "Agora Web",
    year: "2025",
    context: "BTS SIO · Team project",
    tagline: "The back office of the MJC Agora youth club.",
    cover: "/assets/agoraweb.png",
    accent: "#b0303a",
    facts: [
      ["Role", "Developer in a team"],
      ["Context", "BTS SIO, second year, sprint 5"],
    ],
    stack: ["Symfony", "PHP", "Doctrine", "Twig", "MySQL"],
    links: {
      github: "https://github.com/Lavarice/Mission4/tree/sprint54",
      doc: "/assets/agoraweb_cr.pdf",
    },
    body: [
      "AgoraBO is the back office the MJC Agora uses to manage its video games, tournaments, participants, PEGI ratings and platforms. The project grew over several sprints: first a PHP back office in MVC with Twig templates, then a move to Symfony.",
      "In sprint 5 we brought in the Doctrine ORM and rebuilt the management forms around entities instead of hand-written SQL queries, to make the application sturdier, safer and easier to extend.",
      "Step by step: the database and the genres, generated CRUD forms for the video games, tournaments linked to their category (many-to-one), then participants and tournaments linked both ways (many-to-many).",
      "We split the work on a Trello board and merged it on GitHub.",
    ],
    gallery: [
      { src: "/assets/projects/agora-web/genres.jpg", caption: "Managing the genres" },
      { src: "/assets/projects/agora-web/tournaments.jpg", caption: "The list of tournaments" },
      { src: "/assets/projects/agora-web/tournament-form.jpg", caption: "Editing a tournament" },
      { src: "/assets/projects/agora-web/entity.jpg", caption: "A Doctrine entity with its relation" },
    ],
  },
  {
    slug: "agora-mobile",
    title: "Agora Mobile",
    year: "2025",
    context: "BTS SIO · Mobile",
    tagline: "The mobile companion of Agora, built for the MJC Agora.",
    cover: "/assets/covers/agora-mobile.jpg",
    accent: "#e06c75",
    facts: [
      ["Role", "Developer, the Brands page"],
      ["Team", "Four students, one page each"],
    ],
    stack: ["React Native", "Firestore", "Android Studio"],
    links: {
      github: "https://github.com/MartinLe0/AgoraMobile",
      doc: "/assets/agoramobile.pdf",
    },
    body: [
      "The MJC Agora wanted a mobile app, free to use and read-only, that lists its games, genres, brands, PEGI ratings and platforms.",
      "We built it with React Native for Android, tested it on the Android Studio emulator and stored the data in Firestore, a NoSQL database. The app has a menu, a list for each kind of data and a detail page for every game.",
      "Each of us took one page; mine was the Brands page. The hardest part was that every tool was new to all of us, so a lot of the sprint went into learning them.",
    ],
    gallery: [
      { src: "/assets/projects/agora-mobile/menu.jpg", caption: "The menu" },
      { src: "/assets/projects/agora-mobile/games.jpg", caption: "The list of games" },
      { src: "/assets/projects/agora-mobile/detail.jpg", caption: "A game's details" },
      { src: "/assets/projects/agora-mobile/usecase.jpg", caption: "Use case diagram of the first sprint" },
    ],
  },
  {
    slug: "omori-weather",
    title: "Omori Weather",
    year: "2025",
    context: "Personal project",
    tagline: "A weather widget where the characters react to the weather.",
    cover: "/assets/omori/preview.gif",
    accent: "#c9474f",
    pet: true,
    facts: [
      ["Role", "Solo, just for fun"],
      ["Made with", "Electron and the Open-Meteo API"],
    ],
    stack: ["Electron", "Open-Meteo API", "HTML / CSS / JS"],
    links: {
      github: "https://github.com/Kamdinee/omori-weather",
    },
    body: [
      "A small desktop weather widget inspired by the look of the game OMORI. The characters' mood follows the weather: happy when it's sunny, sad when it rains, scared when it freezes.",
      "The weather and the city search come from the Open-Meteo API, in real time. Search works with French names too (\"Londres\" finds London), and one click switches between Celsius and Fahrenheit.",
      "It runs on Electron with plain HTML, CSS and JavaScript to stay light, and builds into a standalone executable. Next on the list: more emotions and weather scenarios, a day and night mode, and sounds and text animations in the spirit of the game.",
      "A fan project: OMORI, its characters and its art belong to OMOCAT.",
    ],
  },
  {
    slug: "stageconnect",
    title: "StageConnect",
    year: "2024",
    context: "BTS SIO · Web",
    tagline: "A platform that connects students and companies for internships.",
    cover: "/assets/covers/stageconnect.jpg",
    accent: "#9a9a9a",
    facts: [
      ["Role", "Front-end and styling"],
      ["Team", "Four students"],
    ],
    stack: ["PHP", "JavaScript", "MySQL"],
    links: {
      doc: "/assets/stageconnect.pdf",
    },
    body: [
      "\"By students, for students\": StageConnect lists internship offers, lets students read and leave reviews of companies, and manage their account. There is also a FAQ.",
      "We split the work four ways: database and UML, PHP features, and two of us on the front-end. I took care of the front-end and the styling.",
      "The project taught us as much about teamwork as about code. Too little communication, a split of tasks that was too rigid and a few git conflicts pushed us to try daily stand-ups, Notion, pair programming and a cleaner git workflow.",
      "Planned next: messaging, an admin panel, account deletion (GDPR), two-factor authentication and a responsive layout.",
    ],
    gallery: [
      { src: "/assets/projects/stageconnect/login.jpg", caption: "Logging in" },
      { src: "/assets/projects/stageconnect/reviews.jpg", caption: "Company reviews" },
      { src: "/assets/projects/stageconnect/faq.jpg", caption: "The FAQ" },
      { src: "/assets/projects/stageconnect/mcd.jpg", caption: "The data model" },
    ],
  },
  {
    slug: "challenge-vr",
    title: "Challenge VR 2025",
    year: "2025",
    context: "Team challenge",
    tagline: "A rainy meadow to explore in virtual reality.",
    cover: "/assets/covers/challenge-vr.jpg",
    accent: "#a4161a",
    facts: [
      ["Role", "Back office, reports, objects in the VR scene"],
      ["Team", "Three students"],
    ],
    stack: ["A-Frame", "JavaScript", "PHP", "MySQL"],
    links: {
      github: "https://github.com/flanOcaramel/Challenge2eVR",
      doc: "/assets/Rapport Final du challenge.pdf",
    },
    body: [
      "A challenge in the second year of the BTS. The brief: a publisher launches a VR concept where users pick an avatar, then dive into one of five worlds. Five teams each built one world, plus a back office to create an account, styled like a video game menu.",
      "Our team got the rainy meadow: a calm field with a house, a pen with animals and trees all around.",
      "I built the back office (the account creation flow and the admin side that manages users, avatars and worlds), wrote the daily and weekly reports, and added features and objects to the VR scene.",
      "The world runs on A-Frame, with a rain system and objects you can grab. The hardest part was the physics. The project was hosted on PlanetHoster.",
    ],
    gallery: [
      { src: "/assets/projects/challenge-vr/avatar.jpg", caption: "Choosing an avatar and a world" },
      { src: "/assets/projects/challenge-vr/meadow.jpg", caption: "The meadow, with the pen and the animals" },
      { src: "/assets/projects/challenge-vr/worlds.jpg", caption: "Managing the worlds in the back office" },
      { src: "/assets/projects/challenge-vr/admin.jpg", caption: "Admin login" },
    ],
  },
];

export default projects;
