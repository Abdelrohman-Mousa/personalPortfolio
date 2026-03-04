import { useTranslation } from "react-i18next";
import Counter from "./Counter";
import "./workin.scss";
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

const WorkIn = () => {

   const { t } =useTranslation();

   const ref = useRef();
   const isInView = useInView(ref, {margin:"-200px"});
    
  return (
    <div className='container workin' id='WorkIN' ref={ref}>
        <div className="title">
           <motion.h1 
            variants={textVariants}
            animate={isInView ? "animate" : "initial" }
           >
             {t("workinTitle")}
           </motion.h1>
           <motion.div
            variants={listVariants}
            animate={isInView ? "animate" : "initial" }
           className="img-work">
            <img src="/assets/icons/upwork2.svg" alt="upWork" />
            <h4><span>Up</span>work - {t("FreelancePlatform")}</h4>
           </motion.div>
        </div>

        <motion.div 
         variants={listVariants}
         animate={isInView ? "animate" : "initial" }
        className="upWork">
            <div className="contactUpWork">
                <div className="avatar">
                  <img src="/assets/images/marei.jpg" alt="marei" />
                </div>
                <div className="name">
                   <h5>{t("AbdelrohmanMarei")}</h5>
                   <div className="location">
                     <img src="/assets/icons/location.png" alt="" />
                     <p>{t("Cairo,Egypt")}</p>
                   </div>
                </div>
            </div>

            <div className="btn-upWork">
               <a href="https://www.upwork.com/freelancers/~0114f60f261b8a6156" target="blank">
                  <h5>{t("MyUpworkProfile")}</h5>
                  <img src="/assets/icons/top-right.png" alt="top-right" />
               </a>
            </div>
        </motion.div>

        <motion.div
          variants={textVariants}
          animate={isInView ? "animate" : "initial" }
        className="title-job">
           <div className="name-job">
              <h2>{t("Front-EndReactDeveloper")}</h2>
              <p>$12,00/hr</p>
           </div>
           <div className="disc">
             <h4>{t("upWorkDesc1")}</h4>
             <h4>{t("upWorkDesc2")}</h4>
             <h4>{t("upWorkDesc3")}</h4>
             <h5>{t("upWorkDesc4")}</h5>
           </div>

          <div className="counterList">
            <Counter from={0} to={20} text={t("ProjectsCompleted")}/>
            <Counter from={0} to={15} text={t("SatisfiedClients")}/>
          </div>
        </motion.div>

    </div>
  )
}

export default WorkIn