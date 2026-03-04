import { useTranslation } from 'react-i18next';
import './footer.scss';

const Footer = () => {
  const { t } =useTranslation();
  
  return (
    <div className="footer">
       <div className="footerInfo">
          <h3>{t("AbdelrohmanMarei")}</h3>

          <div className='social-link'>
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
          </div>

          {/* Copyright */}
          <p className="footerCopy">{t("Copyright")} </p>
       </div>
    </div>
  )
}

export default Footer