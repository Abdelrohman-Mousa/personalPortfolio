import { useTranslation } from 'react-i18next';
import './footer.scss';

const Footer = () => {
  const { t } =useTranslation();
  
  return (
    <div className="footer">
       <div className="footerInfo">
          <h3>{t("AbdelrohmanMarei")}</h3>
          <h4>فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى ٱللَّهِ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُتَوَكِّلِينَ</h4>
          
          {/* Copyright */}
          <p className="footerCopy">{t("Copyright")} </p>
       </div>
    </div>
  )
}

export default Footer