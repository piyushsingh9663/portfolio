import shopz from "../assets/images/ShopZ.png";
import bolbuddy from "../assets/images/BolBuddy.png";
import passgenx from "../assets/images/PassGenX.png";

const projects = [
  {
    id: 1,
    title: "ShopZ",
    image: shopz,
    description:
      "A full-stack MERN e-commerce platform with authentication, payments, admin dashboard, and order management.",

    tech: [
      "React",
      "Redux",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay",
      "Cloudinary",
    ],

    features: [
      "JWT Authentication",
      "Role Based Access",
      "Order Tracking",
      "Admin Dashboard",
    ],

    live: "https://shop-z-1a.vercel.app/",
    github: "https://github.com/piyushsingh9663/shopz",
  },

  {
    id: 2,
    title: "BolBuddy",
    image: bolbuddy,
    description:
      "AI chatbot powered by Gemini API with secure authentication and real-time conversations.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini API",
    ],

    features: [
      "AI Chat",
      "Authentication",
      "Markdown Support",
      "REST APIs",
    ],

    live: "https://bolbuddy-app.vercel.app/",
    github: "https://github.com/piyushsingh9663/BolBuddy-app",
  },

  {
    id: 3,
    title: "PassGenX",
    image: passgenx,
    description:
      "Password Generator using Web Crypto API with responsive UI.",

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Crypto API",
    ],

    features: [
      "Strong Passwords",
      "Responsive",
      "Copy Password",
    ],

    live: "https://piyushsingh9663.github.io/PassGenX/",
    github: "https://github.com/piyushsingh9663/PassGenX",
  },
];

export default projects;