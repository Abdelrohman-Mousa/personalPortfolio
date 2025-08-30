import { useTranslation } from 'react-i18next';
import './certificate.scss';
import Carousel from 'react-bootstrap/Carousel';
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


const certificateSlides = [
  {
    img: "./assets/images/certi-1.png",
  },
  {
    img: "./assets/images/certi-2.png",
  }
]


const Certificate = () => {
  const { t } =useTranslation();

  const ref = useRef();
  const isInView = useInView(ref, {margin:"-200px"});

  return (
    <div className='container certi' id='Certification' ref={ref}>
      <motion.div 
      className='title'
      variants={textVariants}
      animate={isInView ? "animate" : "initial" }
      >
        <h1 className='certii'>{t("certi")}</h1>
      </motion.div>

      <div className='box'> 
         <Carousel>
           {certificateSlides.map((slide, index) => (
             <Carousel.Item key={index} interval={1000}>
               <img src={slide.img} alt={slide.title} />
             </Carousel.Item>
           ))}
         </Carousel>
      </div>
    </div>
  )
}

export default Certificate