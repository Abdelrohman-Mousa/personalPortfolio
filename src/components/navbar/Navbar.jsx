import { useTranslation } from 'react-i18next';
import LangToggle from '../langToggle/LangToggle';
import Sidebar from '../sidebar/Sidebar';
import './navbar.scss';
import { trackEvent } from '../../analytics';

const Navbar = () => {

  const { t } = useTranslation();

  return (
    <div className='container navbar'>
        <div className='lang button-click'>
            <LangToggle />
        </div>
        <div className='box'>
           <div className='cv button-click'>
            <a href="/cv/Abdelrohman-Mousa-MareiFrontCV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("Download CV", "Button", "Navbar")}
              >
               {t("downloadCv")}
              </a>
           </div>
           <div className='contact button-click'>
            <a href="#Contact">{t("contact")}</a>
           </div>
        <Sidebar />
        </div>
    </div>
  )
}

export default Navbar