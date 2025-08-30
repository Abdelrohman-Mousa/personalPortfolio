import { useTranslation } from 'react-i18next';
import { useTypewriter, Cursor } from 'react-simple-typewriter'
import './home.scss';
import { useRef } from 'react';
import { motion, useInView } from "framer-motion";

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

const Home = () => {
  const { t } =useTranslation();

   const ref = useRef();
   const isInView = useInView(ref, {margin:"-200px"});


  const [text] = useTypewriter({
    words: [t("frontEnd"), t("react"), t("ui&ux"), t("accountant")],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });

  return (
    <div className='container home' id='HomePage' ref={ref}>
      <div className='info'>
         <motion.h3
          variants={textVariants}
          animate={isInView ? "animate" : "initial" }
         >
            {t("welcome")}
         </motion.h3>

         <motion.div
         className='details'
         variants={listVariants}
         animate={isInView ? "animate" : "initial" }
         >
           <h1>{t("name")}</h1>
           
           <h4>{text}
             <Cursor 
              cursorBlinking="false"
              cursorStyle="|"
              cursorColor='#58b1ff'
           />
           </h4>
           <p>{t("desc")}</p>
         
           <div className='social'>
            <a href='https://www.facebook.com/abdelrohmanmoussa' target='blank'>
               <img src="./assets/icons/facebook.png" alt="facebook" />
            </a>
            <a href='https://www.instagram.com/marey__2004/' target='blank'>
               <img src="./assets/icons/instagram.png" alt="insta" />
            </a>
            <a href='https://x.com/AbdelrohmanMar1' target='blank'>
               <img src="./assets/icons/twitter.png" alt="teitter" />
            </a>
            <a href='https://www.linkedin.com/in/abdelrhman-marei-978904255/' target='blank'>
               <img src="./assets/icons/linkedin.png" alt="linkedin" />
            </a>
            <a href='https://github.com/Abdelrohman-Mousa' target='blank'>
               <img src="./assets/icons/github.png" alt="github" />
            </a>
            <a href='https://wa.me/201126478733?text=مرحبًا، انا عبدالرحمن يمكننا التواصل خاص علي هذا الرقم' target='blank'>
               <img src="./assets/icons/whatsapp.png" alt="whatsApp" />
            </a>
            <a href='https://t.me/AbdelrhmanMarei?start=Hello' target='blank'>
               <img src="./assets/icons/telegram.png" alt="telegram" />
            </a>
            {/* <a href="mailto:abdelrohmanmarey@gmail.com?subject=Hello&body=I would like to connect" target="blank" >
               <img src="./assets/icons/email.png" alt="email" />
            </a> */}
           </div>
         </motion.div>
      </div>

      <motion.div
      className='image'
       variants={textVariants}
       animate={isInView ? "animate" : "initial" }
      >
         <img src="./assets/images/marei-1.png" alt="personal" />
      </motion.div>

       <img className="down" src="./assets/icons/down.png" alt="down" />
       <img className="down down2" src="./assets/icons/down.png" alt="down" />
       <img className="down down3" src="./assets/icons/down.png" alt="down" />
    </div>
  )
}

export default Home