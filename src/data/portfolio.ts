import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiPython,
  SiFastapi,
  SiFlask,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiGithub,
  SiJira,
  SiConfluence,
  SiDotnet,
  SiPhp,
  SiN8n,
  SiRailway,
  SiVercel,
} from "@icons-pack/react-simple-icons";
import { Database } from "lucide-react";

export const PORTFOLIO_DATA = {
  profile: {
    cvUrl: "/Cv_Avedano_Juan_Cruz_Backend.pdf", // Ruta directa al archivo en public
    name: "Juan Cruz Avedano",
    title: "Backend Developer · Python (FastAPI/Flask) · React & TypeScript",
    tagline: "Desarrollo software a medida que resuelve problemas reales de negocio.",
    availability: "Disponible para proyectos freelance",
    education: "Técnico en Desarrollo de Software · ISSD (2023–2025)",
    location: "Córdoba, Argentina",
    email: "juan.avedano.contact@gmail.com",
    linkedin: "https://www.linkedin.com/in/juan-cruz-avedano-165b90239/",
    github: "https://github.com/Juan-Avedano",
    about:
      "Desarrollo software que resuelve problemas reales de negocio y lo llevo a producción. Me especializo en backend con Python (FastAPI) y tengo experiencia en frontend con React y TypeScript. Antes de programar fui supervisor y jefe de equipo, de ahí traigo comunicación clara y resolución bajo presión.",
  },

  services: [
    { title: "Turnos y agenda", text: "Gestión de turnos en tiempo real para negocios con agenda." },
    { title: "Caja y comisiones", text: "Cierre de caja, liquidación de sueldos y comisiones." },
    { title: "Catálogos con pedidos", text: "Catálogo web con pedidos por WhatsApp y panel de administración." },
    { title: "Automatizaciones", text: "Confirmaciones, recordatorios y reactivación de clientes con n8n." },
  ],

  skillGroups: [
    {
      title: "Infraestructura & Backend Core",
      items: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "FastAPI", icon: SiFastapi, color: "#05998B" },
        { name: "Flask", icon: SiFlask, color: "currentColor" },
        { name: "C# (.NET)", icon: SiDotnet, color: "#512BD4" },
        { name: "PHP", icon: SiPhp, color: "#777BB4" },
      ],
    },
    {
      title: "Bases de Datos y Operaciones",
      items: [
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "SQL Server", icon: Database, color: "#CC2927" },
        { name: "Docker", icon: SiDocker, color: "#2496ED" },
      ],
    },
    {
      title: "Desarrollo Frontend & Herramientas",
      items: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      ],
    },
    {
      title: "Despliegue, Automatización & Gestión",
      items: [
        { name: "Jira", icon: SiJira, color: "#0052CC" },
        { name: "Confluence", icon: SiConfluence, color: "#172B4D" },
        { name: "Git / GitHub", icon: SiGithub, color: "currentColor" },
        { name: "n8n", icon: SiN8n, color: "#EA4B71" },
        { name: "Railway", icon: SiRailway, color: "currentColor" },
        { name: "Vercel", icon: SiVercel, color: "currentColor" },
      ],
    },
  ],

  projects: [
    {
      slug: "agenza",
      shots: [
        { file: "1.png", caption: "Agenda", group: "Panel del negocio", device: "desktop" },
        { file: "2.png", caption: "Flujo de caja", group: "Panel del negocio", device: "desktop" },
        { file: "3.png", caption: "Liquidación de staff", group: "Panel del negocio", device: "desktop" },
        { file: "9.png", caption: "Fidelización de clientes", group: "Panel del negocio", device: "desktop" },
        { file: "4.png", caption: "Servicios y precios", group: "Panel del negocio", device: "desktop" },
        { file: "5.png", caption: "1. Elige su barbero", group: "Reserva del cliente", device: "mobile" },
        { file: "6.png", caption: "2. Elige el servicio", group: "Reserva del cliente", device: "mobile" },
        { file: "7.png", caption: "3. Elige día y horario", group: "Reserva del cliente", device: "mobile" },
        { file: "8.png", caption: "4. Reserva confirmada", group: "Reserva del cliente", device: "mobile" },
      ],
      featured: true,
      title: "AgenZa",
      subtitle: "SaaS de gestión de turnos",
      description:
        "SaaS de gestión de turnos para barberías, estéticas y negocios con agenda. En uso real en una barbería.",
      features: [
        "Agenda en tiempo real",
        "Cierre de caja y comisiones",
        "Seguimiento de clientes",
        "Despliegue aislado por cliente y marca blanca",
        "Automatizaciones con n8n: confirmaciones, recordatorios, cancelaciones y reactivación de clientes",
      ],
      stack: ["FastAPI", "PostgreSQL", "React", "TypeScript", "Tailwind", "n8n", "Railway", "Vercel", "Cloudflare"],
      status: "En uso real",
      github: "https://github.com/Juan-Avedano/agenza-saas-turnos",
    },
    {
      slug: "unas",
      shots: [
        { file: "1.png", caption: "Agenda del día", group: "App del negocio", device: "mobile" },
        { file: "2.png", caption: "Agenda semanal", group: "App del negocio", device: "mobile" },
        { file: "6.png", caption: "Nuevo turno con servicios y extras", group: "App del negocio", device: "mobile" },
        { file: "3.png", caption: "Clientas y recuperación", group: "App del negocio", device: "mobile" },
        { file: "4.png", caption: "Caja y balance", group: "App del negocio", device: "mobile" },
        { file: "5.png", caption: "Registrar egresos", group: "App del negocio", device: "mobile" },
        { file: "7.png", caption: "Ajustes del negocio", group: "App del negocio", device: "mobile" },
      ],
      featured: true,
      title: "Sistema para estética de uñas",
      subtitle: "Gestión integral del negocio",
      description:
        "Sistema de gestión para un negocio de estética de uñas, en uso.",
      features: [
        "Turnos y alta de clientas",
        "Servicios y extras",
        "Cierre de caja",
        "Liquidación de sueldos",
        "Mensajes para recuperar clientas inactivas",
      ],
      stack: ["FastAPI", "SQLAlchemy", "PostgreSQL", "React", "TypeScript", "Tailwind"],
      status: "En uso",
      github: "https://github.com/Juan-Avedano/sistema-estetica-unas",
    },
    {
      slug: "perfumes",
      shots: [
        { file: "1.png", caption: "Inicio", group: "Tienda online", device: "desktop" },
        { file: "2.png", caption: "Catálogo de perfumes", group: "Tienda online", device: "desktop" },
        { file: "3.png", caption: "Detalle del producto", group: "Tienda online", device: "desktop" },
        { file: "4.png", caption: "Carrito y pedido por WhatsApp", group: "Tienda online", device: "desktop" },
        { file: "5.png", caption: "Productos, precios y stock", group: "Panel de administración", device: "desktop" },
        { file: "6.png", caption: "Estadísticas de visitas", group: "Panel de administración", device: "desktop" },
      ],
      featured: true,
      title: "Catálogo web de perfumes",
      subtitle: "Pedidos por WhatsApp",
      description:
        "Catálogo web con pedidos por WhatsApp y panel de administración con JWT para productos y stock.",
      features: [
        "Pedidos directos por WhatsApp",
        "Panel admin con autenticación JWT",
        "Gestión de productos y stock",
      ],
      stack: ["FastAPI", "SQLAlchemy", "React 19", "TypeScript", "Vite", "Tailwind"],
      status: "",
      github: "https://github.com/Juan-Avedano/catalogo-perfumes",
    },
    {
      slug: "chatbot-issd",
      shots: [
        { file: "1.png", caption: "Captura 1", group: "Capturas", device: "desktop" },
        { file: "2.png", caption: "Captura 2", group: "Capturas", device: "desktop" },
        { file: "3.png", caption: "Captura 3", group: "Capturas", device: "desktop" },
      ],
      featured: false,
      title: "Plataforma de autogestión con chatbot",
      subtitle: "Trabajo Final ISSD · 2024–2025",
      description:
        "Plataforma de autogestión con chatbot híbrido desarrollada como trabajo final de la carrera.",
      features: [],
      stack: ["Python", "Flask", "PostgreSQL"],
      status: "Trabajo final",
      github: "",
    },
  ],
};
