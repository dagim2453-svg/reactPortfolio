// src/data/portfolioData.js

import htmlCssImg from "./assets/images/HTMLCSS.jpg"
import reactImg from "./assets/images/REACT.jpg"
import webpackViteImg from "./assets/images/vite-vs-webpack.png"
import gitGithub from "./assets/images/gitGithub.webp"
import vsImg from "./assets/images/VS.jpg"

import XO from "./assets/images/XO.webp"
import RPS from "./assets/images/RPS.webp"
import roomImg from "./assets/images/room-img.jpg"



export const skillsData = [
  {
    category: "Frontend Baics",
    items: ["HTML5 and CSS"],
    image: htmlCssImg,
  },
  {
    category: " Advanced Frontend",
    items: ["JS and React"],
    image: reactImg,
  },
  {
    category: "Tools",
    items: ["Webpack and Vite"],
    image: webpackViteImg,
  },
  {
    category: "Version Control",
    items: ["Git and Github"],
    image: gitGithub,
  },

  {
    category: "IDEs & Environment",
    items: ["VS Code", "Windows PowerShell"],
    image: vsImg,
  },
];

export const projectsData = [
  {
    id: 1,
    title: "Tic Tac Toe Game",
    description: "A simple, one page XO game.",
    techStack: ["HTML", "CSS", "JS"],
    imgSrc: XO,
  },
  {
    id: 2,
    title: "Rock Paper Scissors",
    description: "an interactive RPS game",
    techStack: ["HTML", "CSS", "JS"],
    imgSrc: RPS,
  },
  {
    id: 3,
    title: "Haile Resorts Static Web",
    description: "A simple webpage for Haile Resorts ",
    techStack: ["HTML", "CSS", "JS"],
    imgSrc: roomImg,
  },
];
