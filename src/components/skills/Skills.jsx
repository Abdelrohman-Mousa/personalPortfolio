import './skills.scss';
import { motion, useInView } from "framer-motion";
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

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

const Skills = () => {
  const { t } =useTranslation();

  const ref = useRef();
  const isInView = useInView(ref, {margin:"-200px"});

  // Data للـ Boxes
  const boxes = [
    {
      img: "/assets/icons/frontend.png",
      title: t("Front-EndDeveloper"),
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js","TypeScript", "React Router", "GraphQL", "Next.js"]
    },
    {
      img: "/assets/icons/styling1.png",
      title: t("Styling&UI"),
      skills: ["Tailwind CSS", "Bootstrap","SCSS / Sass", "Material UI", "Syncfusion", "React Bootstrap", "Framer Motion"]
    },
    {
      img: "/assets/icons/backend.png",
      title: t("Back-EndDeveloper"),
      skills: ["Appwrite", "Firebase", "REST APIs", "GraphQL Server"]
    },
    {
      img: "/assets/icons/programming-language.png",
      title: t("ProgrammingLanguages"),
      skills: ["C++", "JavaScript", "TypeScript"]
    },
    {
      img: "/assets/icons/tools.png",
      title: t("DevelopmentTools"),
      skills: ["Git", "GitHub", "VS Code", "WebStorm", "Vite", "npm / yarn", "Figma", "Canva"]
    },
    {
      img: "/assets/icons/tools2.png",
      title: t("ProductivityTools"),
      skills: ["Microsoft Office", "Project Management", "Zoom", "Notion", "Google Drive"]
    },
    {
      img: "/assets/icons/skill.png",
      title: t("SoftSkills"),
      skills: ["Problem Solving", "Teamwork", "Adaptability", "Creativity", "Critical Thinking", "Communication", "Continuous Learning"]
    },
    {
      img: "/assets/icons/arabic.png",
      title: t("Languages"),
      skills: ["Arabic (Native)", "English (Intermediate / Improving)"]
    }
  ];

  return (
    <div className='skills' id='Skills' ref={ref}>
      <motion.div 
      className='title'
      variants={textVariants}
      animate={isInView ? "animate" : "initial" }
      >
        <h1>{t("skills")}</h1>
      </motion.div>

      <motion.div 
      className='boxs'
      variants={listVariants}
      animate={isInView ? "animate" : "initial" }
      >
        {boxes.map((box, index) => (
          <div className='box' key={index}>
            <div className='address'>
              <img src={box.img} alt={box.title} />
              <h3>{box.title}</h3>
            </div>

            <div className='skill'>
              {box.skills.map((skill, i) => (
                <p key={i}>{skill}</p>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default Skills;
