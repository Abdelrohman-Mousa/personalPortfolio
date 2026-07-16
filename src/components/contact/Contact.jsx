import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './contact.scss';
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';

const variants = {
  initial: {
    y: 50,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const Contact = () => {
    const { t } =useTranslation();

    const ref = useRef();
    const formRef = useRef();
    const [ error, setError] = useState(false);
    const [ success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);


    const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm('service_su9nba8', 'template_d9ni09m', formRef.current, '1wtAkqRzMP0zqrDeN')
      .then((result) => {
          setSuccess(true);
          setLoading(false);
          formRef.current.reset();
        }, (error) => {
          setError(true);
          setLoading(false);
        });
  };

  return (
    <motion.div 
    className='contactSection container' 
     id='Contact'
     ref={ref}
     variants={variants} 
     initial="initial"
     whileInView="animate"
     >
      <motion.div className='infoContact' variants={variants}>
        <motion.h3 variants={variants}>{t("GetInTouch")}</motion.h3>
        <motion.div className='item' variants={variants}>
          <span>{t("Email")}</span>
          <a href="mailto:abdelrohmanmarey@gmail.com">
            <h5>abdelrohmanmarey@gmail.com</h5>
          </a>
        </motion.div>
        <motion.div className='item' variants={variants}>
          <span>{t("Location")}</span>
           <h5>{t("Cairo,Egypt")}</h5>
        </motion.div>
        <motion.div className='item' variants={variants}>
          <span>{t("Mobile")}</span>
           <h5>{t("mobileNumber")}</h5>
        </motion.div>
        <motion.div className='item' variants={variants}>
          <span>{t("WhatsAppContact")}</span>
           <a href="https://wa.me/201126478733" target="_blank" rel="noopener noreferrer">
            <img src="/assets/icons/QRCode2.png" alt="WhatsApp QR" />
          </a>
        </motion.div>
      </motion.div>

      <div className='formContact'>
        <form ref={formRef} onSubmit={sendEmail}>
          <input 
            type="text" 
            required
            placeholder={t("YourName")}
            name="client_name" 
          />

          <input 
            type="email"
            required 
            placeholder={t("YourEmail")} 
            name="to_email"
          />

          <textarea 
            rows={8} 
            placeholder={t("Message")} 
            name='message'
          />

          <button disabled={loading}>
            {loading ? t("Sending") : t("SendMessage")}
          </button>
          {error && <p className="errorMessage">{t("Errormessage")}</p>}
          {success && <p className="successMessage">{t("messagesuccessfully")}</p>}
        </form>
      </div>
    </motion.div>
  )
}

export default Contact