import { useTranslation } from 'react-i18next';
import LangToggle from '../langToggle/LangToggle';
import Sidebar from '../sidebar/Sidebar';
import './navbar.scss';

const Navbar = () => {

  const { t } = useTranslation();

  return (
    <div className='container navbar'>
        <div className='lang button-click'>
            <LangToggle />
        </div>
        <div className='box'>
           <div className='cv button-click'>
            <a href="/cv/AbdelrohmanMousaMareiFront-End(CV).pdf" target="_blank" rel="noopener noreferrer">{t("downloadCv")}</a>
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