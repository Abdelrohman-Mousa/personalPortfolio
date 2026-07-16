import { Link } from 'react-router-dom';
import './project.scss';
import { motion, useInView } from "framer-motion";
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';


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



const Project = () => {
  const { t } =useTranslation();

    const ref = useRef();
    const isInView = useInView(ref, {margin:"-200px"});


    // JSON
    const projects = [
      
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
          "i18next",
          "Framer Motion",
          "Syncfusion",
          t("ResponsiveDesign"),
        ],

        links: [
          {
            icon: "./assets/icons/eye.png",
            text: t("ViewDetails"),
            type: "details",
          },
          {
            icon: "./assets/icons/live-link1.png",
            text: t("LiveDemo"),
            type: "external",
            url: "https://engineering-consulting-platform.vercel.app/",
          },
          {
            icon: "./assets/icons/github.png",
            text: t("GitHub"),
            type: "external",
            url: "https://github.com/Abdelrohman-Mousa/engineering-consulting",
          },
         ],
        },

      {
        id: 1,
        img: "./assets/images/dashboard.png",
        title: t("travelTitle"),
        desc: t("ShortDescriptionTravel"),
        skills: ["React.js", "React Router V7", "TypeScript", "Tailwind CSS", "AppWrite", "Syncfusion", "Sentry", t("ResponsiveDesign")],
        links: [
          { icon: "./assets/icons/eye.png", text: t("ViewDetails"), type: "details" },
          { icon: "./assets/icons/live-link1.png", text: t("LiveDemo"), type: "external", url: "https://travel-agency-dashboard-beryl.vercel.app/" },
          { icon: "./assets/icons/github.png", text: t("GitHub"), type: "external", url: "https://github.com/Abdelrohman-Mousa/travel-agency-dashboard" },
          ]
        },
        
        {
          id: 2,
          img: "./assets/images/chat.png",
          title: t("chatProjectTitle"),
          desc: t("ShortDescriptionChat"),
          skills: ["React.js", "React Router","SCSS", "Tailwind CSS", "Framer Motion", "Firebase"],
          links: [
            { icon: "./assets/icons/eye.png", text: t("ViewDetails"), type: "details" },
            { icon: "./assets/icons/live-link1.png", text: t("LiveDemo"), type: "external", url: "https://chat-app-rn1c.vercel.app/" },
            { icon: "./assets/icons/github.png", text: t("GitHub"),type: "external", url: "https://github.com/Abdelrohman-Mousa/chatApp" },
          ]
        },
            {
              id: 4,
              img: "./assets/images/commerce.png",
              title: t("ECommerceTitle"),
              desc: t("ShortDescriptionECommerce"),
              skills: ["HTML", "CSS", "JavaScript", "LocalStorage", "DOM Manipulation", t("ResponsiveDesign")],
              links: [
                { icon: "./assets/icons/eye.png", text: t("ViewDetails"), type: "details" },
                { icon: "./assets/icons/live-link1.png", text: t("LiveDemo"), type: "external", url: "https://an-e-commerce-website-for-selling.vercel.app/" },
                { icon: "./assets/icons/github.png", text: t("GitHub"), type: "external", url: "https://github.com/Abdelrohman-Mousa/An-e-commerce_website_for_selling_clothes" },
              ]
            },
      //
      // ممكن تضيف باقي المشاريع هنا
    ];



  return (
    <div className='container project' id='Projects' ref={ref}>
      <motion.div
       className='title'
       variants={textVariants}
       animate={isInView ? "animate" : "initial" }
       >
        <h1>{t("titleProject")}</h1>
        <p>{t("praProject")}</p>
      </motion.div>

      <motion.div 
      className="boxs"
      variants={listVariants}
      animate={isInView ? "animate" : "initial" }
      >
         {projects.map((project) => (
           <div className="box" key={project.id}>
             <img src={project.img} alt={project.title} />
             <h2>{project.title}</h2>
             <p>{project.desc}</p>

             <div className="skill">
               {project.skills.map((skill, i) => (
                 <span key={i}>{skill}</span>
               ))}
             </div>

             <div className="btn-links">
               {project.links.map((link, i) => (
                 link.type === "details" ? (
                   <Link key={i} to={`/projects/${project.id}`}>
                     <button>
                       <img src={link.icon} alt={link.text} />
                       <span>{link.text}</span>
                     </button>
                   </Link>
                 ) : (
                   <a 
                     key={i} 
                     href={link.url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                   >
                     <button>
                       <img src={link.icon} alt={link.text} />
                       <span>{link.text}</span>
                     </button>
                   </a>
                 )
               ))}
             </div>
           </div>
         ))}
      </motion.div>

        <div className='all-project'>
      <Link to="/projects">
            <div className='all-pro' >
              <h2>{t("ALLProjectsButton")}</h2>
              <img src="./assets/icons/right-arrow1.png" alt="arrow" />
            </div>
      </Link>
        </div>
      
    </div>
  )
}

export default Project