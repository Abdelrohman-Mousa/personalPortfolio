import { Link, useParams } from "react-router-dom";
import "./projectsDetails.scss";
import { motion, useInView } from "framer-motion";
import { useRef } from 'react';
import { useTranslation } from "react-i18next";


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


export default function ProjectDetails() {
  const { t } = useTranslation();
  
  // JSON
const projects = [ 
  {
    id: 1,
    img: "./assets/images/dashboard.png",
    title: t("travelTitle"),
    desc: t("ShortDescriptionTravel"),
    skills: ["React.js", "React Router V7", "TypeScript", "Tailwind CSS", "AppWrite", "Syncfusion", "Sentry", t("ResponsiveDesign")],
    descAboutProjects: t("DescBigProjctDashboard"),
    keyFeatures: [
      t("travelDashboardFeatures.keyFeature1"),
      t("travelDashboardFeatures.keyFeature2"),
      t("travelDashboardFeatures.keyFeature3"),
      t("travelDashboardFeatures.keyFeature4"),
      t("travelDashboardFeatures.keyFeature5"),
      t("travelDashboardFeatures.keyFeature6"),
      t("travelDashboardFeatures.keyFeature7"),
    ],

    ChallengesSolutions: [
     t("travelDashboardChallengesSolutions.challenge1"),
     t("travelDashboardChallengesSolutions.challenge2"),
     t("travelDashboardChallengesSolutions.challenge3"),
     t("travelDashboardChallengesSolutions.challenge4"),
   ],
    links: {
      live: "https://travel-agency-dashboard-beryl.vercel.app/",
      github: "https://github.com/Abdelrohman-Mousa/travel-agency-dashboard" ,
    },
  },

  //  CHATT
  {
    id: 2,
    img: "./assets/images/chat.png",
    title: t("chatProjectTitle"),
    desc: t("ShortDescriptionChat"),
    skills: ["React.js", "React Router","SCSS", "Tailwind CSS", "Framer Motion", "Firebase"],
    descAboutProjects: t("descBigProjectChat"),
    keyFeatures: [
      t("chatFeatures.keyFeature1"),
      t("chatFeatures.keyFeature2"),
      t("chatFeatures.keyFeature3"),
      t("chatFeatures.keyFeature4"),
      t("chatFeatures.keyFeature5"),
      t("chatFeatures.keyFeature6"),
      t("chatFeatures.keyFeature7"),
    ],
    ChallengesSolutions: [
      t("chatChallengesSolutions.challenge1"),
      t("chatChallengesSolutions.challenge2"),
      t("chatChallengesSolutions.challenge3"),
      t("chatChallengesSolutions.challenge4"),
    ],
    
    links: {
      live: "https://friendly-clafoutis-b25ad2.netlify.app/",
      github: "https://github.com/Abdelrohman-Mousa/chatApp" ,
    },
  },
  // Engineering Consulting Platform
{
  id: 3,

  img: "./assets/images/engineering-consulting.png",

  title: t("engineeringTitle"),

  desc: t("engineeringShortDescription"),

  skills: [
    "React.js",
    "TypeScript",
    "SCSS",
    "Firebase",
    "React Router",
    "React i18next",
    "Syncfusion",
    "Sentry",
    "Framer Motion",
    "Tailwind CSS",
    "EmailJS",
    "Cloudinary",
    "Responsive Design",
  ],

  descAboutProjects: t("engineeringBigDesc"),

  keyFeatures: [
    t("engineering.keyFeature1"),
    t("engineering.keyFeature2"),
    t("engineering.keyFeature3"),
    t("engineering.keyFeature4"),
    t("engineering.keyFeature5"),
    t("engineering.keyFeature6"),
    t("engineering.keyFeature7"),
    t("engineering.keyFeature8"),
  ],

  ChallengesSolutions: [
    t("engineering.challenge1"),
    t("engineering.challenge2"),
    t("engineering.challenge3"),
    t("engineering.challenge4"),
  ],

  links: {
    live: "https://engineering-consulting-platform.vercel.app/",
    github: "https://github.com/Abdelrohman-Mousa/Engineering-Consulting-Platform",
  },
},
  // ECommerce
  {
    id: 4,
    img: "./assets/images/commerce.png",
    title: t("ECommerceTitle"),
    desc: t("ShortDescriptionECommerce"),
    skills: ["HTML", "CSS", "JavaScript", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign")],
    descAboutProjects: t("descBigECommerce"),
    keyFeatures: [
      t("ecommerce.keyFeature1"),
      t("ecommerce.keyFeature2"),
      t("ecommerce.keyFeature3"),
      t("ecommerce.keyFeature4"),
      t("ecommerce.keyFeature5"),
      t("ecommerce.keyFeature6"),
      t("ecommerce.keyFeature7"),
    ],
    ChallengesSolutions: [
      t("ecommerce.challenge1"),
      t("ecommerce.challenge2"),
      t("ecommerce.challenge3"),
      t("ecommerce.challenge4"),
      t("ecommerce.challenge5"),
    ],

    links: {
      live: "https://aquamarine-hummingbird-1093cf.netlify.app/",
      github: "https://github.com/Abdelrohman-Mousa/An-e-commerce_website_for_selling_clothes" ,
    },
  },
  {
    id: 5,
    img: "./assets/images/portoMohamed.png",
    title: t("PersonalPortfolio"),
    desc: t("shortDescPorfolio"),
    skills: ["React.js", "React Bootstrap", "SCSS", "EmailJS", t("ResponsiveDesign") ],
    descAboutProjects: t("bigDescPortfolioMohamed"),
    keyFeatures: [
      t("portfoliobrother.keyFeature1"),
      t("portfoliobrother.keyFeature2"),
      t("portfoliobrother.keyFeature3"),
      t("portfoliobrother.keyFeature4"),
      t("portfoliobrother.keyFeature5"),
    ],
    ChallengesSolutions: [
      t("portfoliobrother.challenge1"),
      t("portfoliobrother.challenge2"),
      t("portfoliobrother.challenge3"),
      t("portfoliobrother.challenge4"),
    ],
    links: {
      live: "https://my-portfolio-marei.netlify.app/",
      github: "https://github.com/Abdelrohman-Mousa/portfolio-2" ,
    },
  },
  {
    id: 6,
    img: "./assets/images/portoMohamed.png",
    title: t("toDoListTitle"),
    desc: t("shortDescToDo"),
    skills: ["HTML", "CSS", "JavaScript", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign") ],
    descAboutProjects: t("bigDescToDo"),
    keyFeatures: [
      t("todoList.keyFeature1"),
      t("todoList.keyFeature2"),
      t("todoList.keyFeature3"),
      t("todoList.keyFeature4"),
      t("todoList.keyFeature5"),
    ],
    ChallengesSolutions: [
      t("todoList.challenge1"),
      t("todoList.challenge2"),
      t("todoList.challenge3"),
      t("todoList.challenge4"),
    ],
    links: {
      live: "https://todoollistt.netlify.app/",
      github: "https://github.com/Abdelrohman-Mousa/ToDoList_App",
    },
  },
  {
    id: 7,
    // img: "./assets/images/portoMohamed.png",
    title: t("giminiTitle"),
    desc: t("shortDescToDo"),
    skills: ["HTML", "CSS", "JavaScript","Rest-APIs", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign") ],
    descAboutProjects: t("bigDescGimini"),
    keyFeatures: [
      t("gemini.keyFeature1"),
      t("gemini.keyFeature2"),
      t("gemini.keyFeature3"),
      t("gemini.keyFeature4"),
      t("gemini.keyFeature5"),
    ],
    ChallengesSolutions: [
      t("gemini.challenge1"),
      t("gemini.challenge2"),
      t("gemini.challenge3"),
      t("gemini.challenge4"),
    ],

    links: {
      live: "https://gemiiniclone.netlify.app/",
      github: "https://github.com/Abdelrohman-Mousa/Gemini_Clone",
    },
  },

]; // نفس بيانات المشاريع



  const ref = useRef();
  const isInView = useInView(ref, {margin:"-200px"});

  const { id } = useParams(); // هنا بنقرأ الـ id من الرابط
  const project = projects.find(p => p.id === parseInt(id));

  if (!project) {
    return <div>
      <h2>Project not found</h2>
          <Link to="/projects">
          <button className="btn-foundPage">
            <img src="/assets/icons/back.png" alt="gf" />
            <h4>{t("goBack")}</h4>
          </button>
        </Link>
    </div>;
  }

  return (
    <div className="details" ref={ref}>
      <div className="head">
        <Link to="/projects">
          <motion.button
          className="btn-back"
          whileHover={{ x: -3 }} // نفس التأثير بتاع translateX(-3px)
          transition={{ duration: 0.001}}
          variants={textVariants}
          animate={isInView ? "animate" : "initial" }
          >
            <img src="/assets/icons/back.png" alt="gf" />
            <h4>{t("goBack")}</h4>
          </motion.button>
        </Link>
         <motion.div
         className="info"
        variants={textVariants}
        animate={isInView ? "animate" : "initial" }
         >
            <h1>{project.title}</h1>
            <p>{project.desc}</p>
         </motion.div>
      </div>
      

      <div className="box-content">
        <div className="tools">
           <div className="butn">
            <a href={project.links.live} target="blank">
              <button>
                  <img src="/assets/icons/live-link1.png" alt="link live" />
                  <h3>{t("LiveDemo")}</h3>
              </button>
            </a>  
            <a href={project.links.github} target="blank">
              <button>
                <img src="/assets/icons/github.png" alt="github" />
                  <h3>{t("GitHub")}</h3>
              </button>
           </a>
           </div>
           {/* Skills */}
           <div className="skill">
            <h2>{t("TechnologiesUsedTitle")}</h2>
            <div className="sk">
              {project.skills.map((techItem, i) => (
                  <span key={i}>{techItem}</span>
              ))}
            </div>  
           </div>
           
           {/* Key Features */}
           <div className="feature-project">
              <h2>{t("KeyFeaturesTitle")}</h2>
              <div className="feature">
                {project.keyFeatures.map((techItem, i) => (
                  <p key={i}>{techItem}</p>
              ))}
              </div>
           </div>

           {/* Challenges & Solutions */}
           <div className="challenges feature-project">
             <h2>{t("ChallengesSolutionsTitle")}</h2>
             <div className="chall feature">
                 {project.ChallengesSolutions.map((Item, i) => (
                  <p style={{ whiteSpace: "pre-line" }} key={i}>{Item}</p>
              ))}
             </div>
           </div>

        </div>

        <div className="content">
           <div className="desc">
             <h1>{t("AboutThisProject")}</h1>
             <p>{project.descAboutProjects}</p>
           </div>
        </div>
      </div>
    </div>
  );
}
