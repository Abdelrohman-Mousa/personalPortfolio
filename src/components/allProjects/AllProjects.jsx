import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import "./allProjects.scss";
import { motion, useInView } from "framer-motion";
import { useRef } from 'react';

// FRAMER MOTION
const textVariants = {
  initial: {
      x: -100,
      y: -100,
      opacity: 0,
  },
  animate: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
          duration: 1,
      },
  },
};

const listVariants = {
  initial: {
      x: -100,
      opacity: 0,
  },
  animate: {
      x: 0,
      opacity: 1,
      transition: {
          duration: 1,
          staggerChildren: 0.5,
      },
  },
};


const AllProjects = () => {
  const { t } = useTranslation();


  const ref = useRef();
  const isInView = useInView(ref, {margin:"-200px"});


  // JSON
  const projectsData = [
    {
      id: 1,
      title: t("travelTitle"),
      image: "/assets/images/dashboard.png",
      description: t("DescBigProjctDashboard"),
      tech: ["React.js", "React Router V7", "TypeScript", "Tailwind CSS", "AppWrite", "Syncfusion", "Sentry", t("ResponsiveDesign")],
      links: {
        live: "https://travel-agency-dashboard-beryl.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/travel-agency-dashboard" ,
      },
    },
    {
      id: 2,
      title: t("chatProjectTitle"),
      image: "/assets/images/chat.png",
      description: t("descBigProjectChat"),
      tech: ["React.js", "React Router","SCSS", "Tailwind CSS", "Framer Motion", "Firebase"],
      links: {
        live: "https://chat-app-rn1c.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/chatApp",
      },
    },
    {
      id: 3,

      title: t("engineeringTitle"),

      image: "/assets/images/engineering-consulting.png",

      description: t("engineeringShortDescription"),

      tech: [
        "React.js",
        "TypeScript",
        "SCSS",
        "Firebase",
        "React Router",
        "React i18next",
        "EmailJS",
        "Cloudinary",
        t("ResponsiveDesign"),
      ], 

      links: {
        live: "https://engineering-consulting-platform.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/Engineering-Consulting-Platform",
     },
    },
    {
      id: 4,
      title: t("ECommerceTitle"),
      image: "/assets/images/commerce.png",
      description: t("descBigECommerce"),
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign") ],
      links: {
        live: "https://an-e-commerce-website-for-selling.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/An-e-commerce_website_for_selling_clothes",
      },
    },
    {
      id: 5,
      title: t("PersonalPortfolio"),
      image: "/assets/images/portoMohamed.png",
      description: t("bigDescPortfolioMohamed"),
      tech: ["React.js", "React Bootstrap", "SCSS", "EmailJS", t("ResponsiveDesign") ],
      links: {
        live: "https://mohamed-marei.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/portfolio-2",
      },
    },
    {
      id: 6,
      title: t("toDoListTitle"),
      image: "/assets/images/todoList.png",
      description: t("bigDescToDo"),
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign") ],
      links: {
        live: "https://to-do-list-7lk8.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/ToDoList_App",
      },
    },
    {
      id: 7,
      title: t("giminiTitle"),
      image: "/assets/images/gamini.png",
      description: t("bigDescGimini"),
      tech: ["HTML", "CSS", "JavaScript","Rest-APIs", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign") ],
      links: {
        live: "https://gemini-clone-two-sand.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/Gemini_Clone",
      },
    },
    {
      id: 8,
      title: t("crudsTitle"),
      image: "/assets/images/cruds.png",
      description: t("bigDescCruds"),
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage", "DOM Manipulation" ],
      links: {
        live: "https://javascript-project-cruds.vercel.app/",
        github: "https://github.com/Abdelrohman-Mousa/Gemini_Clone",
      },
    },
    // ممكن تضيف مشاريع تانية هنا
  ];


  return (
    <div className='all-pro' ref={ref}>
      <div className='head'>
        <Link to="/">
          <motion.div
           className='btn-back'
           whileHover={{ x: -3 }} // نفس التأثير بتاع translateX(-3px)
           transition={{ duration: 0.001}}
           variants={textVariants}
           animate={isInView ? "animate" : "initial" }
           >
            <img src="/assets/icons/back.png" alt="back" />
            <h4>{t("goBack")}</h4>
          </motion.div>
        </Link>
        <motion.div
        className='title'
        variants={textVariants}
        animate={isInView ? "animate" : "initial" }
        >
          <h1>{t("ProjectsPage")}</h1>
          <p>{t("pragraphProjectPage")}</p>
          <div className="line"></div>
        </motion.div>
      </div>

      <motion.div
      className="projects"
      variants={listVariants}
      animate={isInView ? "animate" : "initial" }
      >
        <div className="allProjects">
          {projectsData.map((project, index) => (
            <div className="project" key={index}>
              <div className="image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="info">
                <div className="desc">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <div className="icons">
                    {project.tech.map((techItem, i) => (
                      <span key={i}>{techItem}</span>
                    ))}
                  </div>
                </div>
                <div className="btn-linkk">
                  <Link to={`/projects/${project.id}`}>
                    <button>
                      <img src="./assets/icons/eye.png" alt="Details" />
                      <span>{t("ViewDetails")}</span>
                    </button>
                  </Link>
                  <a href={project.links.live} target="blank">
                    <button>
                      <img src="./assets/icons/live-link1.png" alt="Live" />
                      <span>{t("LiveDemo")}</span>
                    </button>
                  </a>
                  <a href={project.links.github} target="blank">
                    <button>
                      <img src="./assets/icons/github.png" alt="GitHub" />
                      <span>{t("GitHub")}</span>
                    </button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="last">
        <h3>{t("lastPraProgect")}</h3>
      </div>
    </div>
  );
};

export default AllProjects;
