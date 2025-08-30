import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function LangToggle() {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language || "en");

  const toggle = () => {
    const next = lang === "en" ? "ar" : "en";
    setLang(next);
    i18n.changeLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = next;
    localStorage.setItem("lang", next);
  };

  return (
    <button onClick={toggle} style={{border:"none", backgroundColor:"transparent", color:"#fff", fontSize:"1.2rem"}}>
       <img src="/assets/icons/lang.png" alt="language" /> 
      {lang === "en" ? "عربي" : "English"}
    </button>
  );
}
