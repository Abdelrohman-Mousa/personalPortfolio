import { useTranslation } from 'react-i18next';
import './about.scss';
import { motion, useInView } from "framer-motion";
import { useRef } from 'react';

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

const About = () => {
    const { t } =useTranslation();
    
    const ref = useRef();
    const isInView = useInView(ref, {margin:"-200px"});

  return (
    <div className='container about' id='AboutME' ref={ref}>
      <motion.div
        variants={textVariants}
        animate={isInView ? "animate" : "initial" }

      className='title'>
        <h1>{t("About ME")}</h1>
      </motion.div>

     <div className='about-section'>
      <motion.div 
      className='image'
      variants={textVariants}
      animate={isInView ? "animate" : "initial" }
      >
         <img src="/assets/images/marei.jpg" alt="imageAbout" />
      </motion.div>

      <motion.div
      className='info'
       variants={listVariants}
       animate={isInView ? "animate" : "initial" }
      >
         <p>
           {t("aboutP1")} <br />
           {t("aboutP2")} <br />
           {t("aboutP3")}
         </p>
         <p className='p-work'>
           {t("aboutP4")}
        </p>
      

      <div className="about-skills">
            <div className="about-skill">
             <p>HTML & CSS</p>
              <div className="skill-bar" style={{ width: "50%" }}></div>
           </div>
            <div className="about-skill">
             <p>REACT JS</p>
              <div className="skill-bar" style={{ width: "70%" }}></div>
            </div>
           <div className="about-skill">
             <p>JAVASCRIPT</p>
             <div className="skill-bar" style={{ width: "60%" }}></div>
           </div>
           <div className="about-skill">
             <p>TYPESCRIPT</p>
             <div className="skill-bar" style={{ width: "56%" }}></div>
           </div>
           <div className="about-skill">
             <p>NEXT JS</p>
             <div className="skill-bar" style={{ width: "50%" }}></div>
           </div>
          </div>
       </motion.div> 
      </div>
    </div>
  )
}

export default About