// import profile_image from "./profile-image.png";
import dark_mode from "./dark_mode.png";
import menu_icon from "./menu_icon.png";
import close from "./close.png";
import white_close from "./white_close.png";
import profile_pic from "./profile_pic.jpg";
import download from "./download.png";
import visit_aus from "./visit_australia.jpg";
import destination_finder from "./destination_finder.jpg";
import maths_game from "./maths_game.jpg";
import arrow from "./arrow.png";
import linkedInLogo from "./linkedInLogo.png";
import githubLogo from "./githubLogo.png";
import sun_icon from "./sun_icon.png";
import menu_white from "./menu_white.png";
import arrow_white from "./arrow_light.png";
import github_white from "./github-white.png";
import linkedin_white from "./linkedin-white.png";
import download_white from "./download-white.png";
import photosite from "./photosite.png";
import webdev from "./webdev.png";
import notesapp from "./notes_app.jpg";
import stopwatch from "./Stopwatch.jpg";
import doodle from "./doodle.jpg";
import climate from "./climate.png";
import food from "./food_blog.jpg";
import distance from "./distance.png";
import visit from "./visit.png";

export const assets = {
  //   profile_image,
  dark_mode,
  menu_icon,
  close,
  white_close,
  profile_pic,
  download,
  visit_aus,
  destination_finder,
  maths_game,
  arrow,
  linkedInLogo,
  githubLogo,
  sun_icon,
  menu_white,
  arrow_white,
  github_white,
  linkedin_white,
  download_white,
  photosite,
  webdev,
  notesapp,
  stopwatch,
  doodle,
  climate,
  food,
  distance,
  visit,
};

export const workData = [
  {
    title: "Frontend project",
    description: "Web Design",
    bgImage: "/work-1.png",
  },
];

export const serviceData = [
  {
    icon: assets.web_icon,
    title: "web design",
    description: "Web development portfolio website",
    link: "",
  },

  {
    icon: assets.mobile_icon,
    title: "mobile app",
    description: "Web development mobile portfolio website",
    link: "",
  },
];

export const experience = [
  {
    title: "Merrehill Marketing - Front End Developer and IT Assistant ",
    description:
      "Experience working on internal systems using PHP, cURL, JavaScript, jQuery, Ajax, Bootstrap, HTML, CSS, SQL (MariaDB), Procedures, Events & Powershell.",
  },
  {
    title: "Ashfield Health - Junior Developer ",
    description:
      "Experience creating pixel perfect sites, microsites and portals from design using HTML, SCSS, PHP, Javascript and Wordpress ACF. Experience creating sites from scratch as well as updating and expanding existing code. Experience using Adobe Photoshop, Adobe XD, Laragon, Koala, Navicat, Sublime, BitBucket, SourceTree.",
  },
];

export const education = [
  {
    title: "Diploma in IT (Web Development) ",
    description:
      "Currently studying toward a diploma in IT (Web Development) at Laneway Education, Melbourne.",
  },
  {
    title: "Complete Web Development Course ",
    description:
      "Online course in web development covering HTML5, CSS, JavaScript, jQuery, Bootstrap, PHP, MySQL and WordPress.",
  },
  {
    title: "BA(Hons) Business",
    description: "2:1 business degree from the University of Durham.",
  },
];

export const devProjectData = [
  // image, title, link, description, skills

  {
    image: assets.photosite,
    title: "Photography Site",
    link: "https://bryonykimphotography.com/",
    description: "A photography e-commerce store.",
    skills: "WordPress, WooCommerce",
  },
  {
    image: assets.webdev,
    title: "My First Website",
    link: "https://bryonykimwebdev.com/",
    description: "My first website - a basic about me website.",
    skills: "php, HTML, CSS, Bootstrap",
  },
  {
    image: assets.visit_aus,
    title: "Visit Australia",
    link: "https://bryonykimwebdev.com/visitAustalia/index.html",
    description: "A tourism website for things to do in Australia.",
    skills: "HTML, CSS, Bootstrap",
  },

  {
    image: assets.maths_game,
    title: "Maths Game",
    link: "https://bryonykimwebdev.com/mathsGame/mathsgame.html",
    description:
      "An interactive maths game with 9 levels of increasing difficulty.",
    skills: "HTML, CSS, Bootstrap, JavaScript",
  },
  {
    image: assets.destination_finder,
    title: "Destination Finder",
    link: "https://bryonykimwebdev.com/appLandingPage/index.html",
    description:
      "A landing page to advertise a company app. Links are not functional.",
    skills: "HTML, CSS, Bootstrap",
  },
  {
    image: assets.notesapp,
    title: "Notes",
    link: "https://bryonykimwebdev.com/NotesApp/index.php",
    description:
      "Make, store, edit and delete important notes here so you don't forget a thing.",
    skills: "HTML, CSS, Bootstrap, jQuery, PHP, MySQL, Ajax",
  },
  {
    image: assets.stopwatch,
    title: "Stopwatch",
    link: "https://bryonykimwebdev.com/stopwatch/index.html",
    description:
      "A stopwatch with a lap tracking feature to compare recorded times.",
    skills: "HTML, CSS, jQuery, Bootstrap",
  },
  {
    image: assets.doodle,
    title: "Doodle",
    link: "https://bryonykimwebdev.com/stopwatch/index.html",
    description:
      "A drawing app with save function. This is not compatible with touch screens. ",
    skills: "HTML, HTML5 Canvas, CSS, jQuery UI",
  },
  {
    image: assets.distance,
    title: "Distance between Cities",
    link: "https://bryonykimwebdev.com/DistanceBetweenCities/",
    description: "Calculate the distance and driving time between two cities.",
    skills: "HTML, CSS, Google Maps APIs, JavaScript, Bootstrap",
  },
  {
    image: assets.climate,
    title: "Climate Conference",
    link: "https://bryonykimwebdev.com/ClimateConference/",
    description: "Homepage mock up from design.",
    skills: "WordPress, Advanced Custom Fields, php, CSS",
  },
  {
    image: assets.food,
    title: "Taste the World",
    link: "https://bryonykimwebdev.com/wp/",
    description: "A food blog. Powered by WordPress.",
    skills: "WordPress, CSS",
  },
  {
    image: assets.visit,
    title: "Visit Melbourne",
    link: "https://bryonykimwebdev.com/VisitMelbourne/index.html",
    description: "A basic HTML multipage website.",
    skills: "HTML, CSS",
  },
];

export const designProjectData = [
  // image, title, link, description, skills
  {
    bgImage: "/waterforall.PNG",
    title: "Water For All",
    link: "https://bryonykimwebdev.com/design-waterforall.html",
    description: "A project to attain donations and volunteers.",
    skills: "Figma, Empathy Mapping, Brainstorming, Design Think, Prototype",
  },

  {
    // bgImage: assets.travelbuddies,
    bgImage: "/travelbuddies.PNG",
    title: "Travel Buddies",
    link: "https://bryonykimwebdev.com/design-travelbuddies.html",
    description: "A travel website for planning trips with friends.",
    skills: "Personas, Customer Journey, Wireframes, Style Guide, Figma ",
  },
  {
    // bgImage: assets.wanderer,
    bgImage: "/wanderer.PNG",
    title: "Wanderer",
    link: "https://bryonykimwebdev.com/design-wanderer.html",
    description: "A travel site for female travellers.",
    skills: "Figma, Persona, Customer Journey, Style Guide, Wireframes",
  },
];

// export const toolsData = [
//   assets.vscode,
//   assets.mongodb,
//   assets.figma,
//   assets.git,
// ];
