import {
  FaChartBar,
  FaCloud,
  FaCode,
  FaCogs,
  FaGlobe,
  FaHeadset,
  FaLightbulb,
  FaMobileAlt,
  FaNetworkWired,
  FaProjectDiagram,
  FaRocket,
} from "react-icons/fa";

// Icon keys used in src/content/services.js
const ICONS = {
  consult: FaLightbulb,
  code: FaCode,
  erp: FaCogs,
  web: FaGlobe,
  mobile: FaMobileAlt,
  cloud: FaCloud,
  integration: FaProjectDiagram,
  infrastructure: FaNetworkWired,
  transformation: FaRocket,
  bi: FaChartBar,
  support: FaHeadset,
};

export const serviceIcon = (key) => ICONS[key] || FaCode;
