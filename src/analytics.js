// src/analytics.js
import ReactGA from "react-ga4";

// حط الـ Measurement ID بتاعك هنا
export const initGA = () => {
  ReactGA.initialize("G-M4ZS6TN5WL");
};

export const trackEvent = (action, category, label) => {
  ReactGA.event({
    action: action,
    category: category,
    label: label,
  });
};
