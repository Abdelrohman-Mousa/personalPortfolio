import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const variants = {
  open: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};
const itemVariants = {
  open: {
    y: 0,
    opacity: 1,
  },
  closed: {
    y: 50,
    opacity: 0,
  },
};


const Links = () => {
  const { t } =useTranslation();

  const items = [
  { id: "HomePage", label: t("HomePage") },
  { id: "AboutME", label: t("AboutME") },
  { id: "Projects", label: t("Projects") },
  { id: "WorkIN", label: t("WorkIN") },
  { id: "Certification", label: t("Certification") },
  { id: "Skills", label: t("Skills") },
  { id: "Contact", label: t("Contact") },
  ];

  return (
    <motion.div className="links" variants={variants}>
      {items.map((item) => (
        <motion.a href={`#${item.id}`} 
        key={item.id} 
        variants={itemVariants} 
        whileHover={{scale:1.1}} 
        whileTap={{scale:0.95}}>
          {item.label}
        </motion.a>
      ))}
    </motion.div>
  )
}

export default Links