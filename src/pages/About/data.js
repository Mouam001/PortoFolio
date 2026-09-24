import gameUser from "../../assets/games.png";
import hospital from "../../assets/hospital.jpg";
import inventaire from "../../assets/IDEA.png";
import finance from "../../assets/finance.png";
import novakom from "../../assets/novakom.jpeg";
import vroomdata from "../../assets/vroomData.png";
import vard from "../../assets/vard.png";
import etudiago from "../../assets/etudiago.png";

export const about = {
    title: "À propos de moi",
    paragraphs: [
        "Ingénieur logiciel diplômé d’un Master 2 en Ingénierie du Logiciel Libre, je dispose de 3 ans d’expérience professionnelle acquise notamment chez IDEA en tant que technicien informatique et développeur d’applications.",
        "Je conçois et développe des applications web, des outils métiers et des solutions Power Platform, de l’analyse du besoin jusqu’au déploiement et à la maintenance. J’accorde une attention particulière à la fiabilité, à l’expérience utilisateur, à la sécurité et à la maintenabilité des solutions."
    ],

};

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} description
 * @property {string} image
 * @property {string[]} tags
 * @property {string} [website]
 * @property {string} [repository]
 * @property {"cover" | "contain"} [imageFit]
 * @property {"Entreprise" | "Association" | "Personnel" | "Académique"} [context]
 */

/** @type {Project[]} */
export const projects = [
    {
        title: "Application Web – Jeux Vidéo",
        description:
            "Application web permettant de consulter le top des jeux, rechercher des titres, afficher les détails, gérer les comptes (connexion/inscription), les favoris, et intégrer un formulaire de contact avec envoi d’e-mails via EmailJS.",
        image: gameUser,
        tags: ["React", "Vite", "API", "Tailwind CSS", "EmailJS"],
        repository: "https://github.com/Mouam001/GamesUsers",
    },
    {
        title: "Gestion Financière",
        description:
            "Application permettant de suivre les dépenses et revenus, visualiser les données, gérer des relevés et suivre des opérations, avec persistance en SQLite et accès à des APIs (interne & OBP).",
        image: finance,
        tags: [".NET 8", "Entity Framework Core", "SQLite", "API"],
        repository: "https://github.com/Mouam001/gestion-finance",
    },
    {
        title: "Projet Agile – Gestion Hôpital (24h)",
        description:
            "Développement en 24h d’une application web pour saisir et consulter des indicateurs de santé (poids, IMC, sommeil, fréquence cardiaque…), gérer plusieurs unités et assurer la sécurité des données, dans un contexte agile.",
        image: hospital,
        tags: ["React", ".NET 8", "API", "Agile", "PostgreSQL"],
        repository: "https://github.com/Mouam001/Gestion-hospital",
    },
    {
        title: "Inventaire du parc informatique (Entreprise)",
        description:
            "Application interne pour assurer le suivi du parc matériel : inventaire, gestion des équipements, consultation de certains identifiants, remontée d’incidents et maintien de la base matériel.",
        image: inventaire,
        imageFit: "contain",
        context: "Entreprise",
        tags: ["PowerApps", "PowerAutomate", "SharePoint (BDD)", "Json"],
        website: "https://www.groupe-idea.com/fr",
    },

    {
        title: "Suivi d’activité – Master Management (Entreprise)",
        description:
            "Application de suivi opérationnel : gestion des cuves, suivi des pourcentages de lignes, identification des éléments à évacuer, planification des opérations de nettoyage.",
        image: inventaire,
        imageFit: "contain",
        context: "Entreprise",
        tags: ["PowerApps", "PowerAutomate", "SharePoint (BDD)", "Json"],
        website:"https://www.groupe-idea.com/fr",
    },
    {
        title: "VARD – IA de Pré-Diagnostic Immobilier",
        description:
            "Conception et développement de VARD, une solution basée sur l’intelligence artificielle dédiée au pré-diagnostic immobilier. L’application analyse les caractéristiques d’un bien afin de fournir des recommandations pour la rénovation, estimer son potentiel de valorisation et faciliter la prise de décision lors de la vente. Le projet vise à automatiser l’évaluation initiale grâce à des modèles intelligents, tout en offrant une interface permettant de visualiser les insights et optimisations possibles.",
        image: vard,
        tags: ["IA", "Machine Learning", "Data Analysis", "Immobilier", "Automation", "Python"],
        repository: "https://github.com/Mouam001/vard",
    },
    {
        title: "NovaKom – Infrastructure IT & Cybersécurité",
        description:
            "Co-fondateur et développeur au sein de NovaKom, une startup innovante basée aux Comores. Conception et mise en place de solutions complètes en infrastructure IT, cybersécurité, administration réseau et développement logiciel. Participation active à la structuration des systèmes informatiques pour les entreprises et PME, avec une approche orientée performance, sécurité et scalabilité.",
        image: novakom,
        tags: ["React", "TS", "Supabase", "Resend"],
        website: "https://www.novakom.tech/",
    },
    {
        title: "EtudiaGo – Plateforme d’accompagnement étudiant",
        description:
            "Plateforme web de l’association EtudiaGo, dont je suis président et développeur. Conçue pour accompagner les étudiants comoriens dans leur projet d’études en France : orientation, démarches Campus France, préparation du visa, installation et vie étudiante. Développement de la plateforme, de son architecture et de ses fonctionnalités avec une attention particulière portée à la sécurité et à l’expérience utilisateur.",
        image: etudiago,
        context: "Association",
        tags: ["React", "TypeScript", "Supabase", "Brevo", "Cloudflare Turnstile"],
        website: "https://etudiago.fr/",
    },
    {
        title: "VroomData – Architecture Multi-Tier avec JEE",
        description:
            "Application d’analyse des immatriculations permettant de connaître le nombre de matricules par année, région, département et ville, de filtrer les véhicules par année, de proposer de futures immatriculations et d’ajouter des favoris.",
        image: vroomdata,
        tags: ["Java", "Spring", "JEE", "PostgreSQL", "ClickHouse", "Grafana", "OpenTelemetry", "Docker"],
        repository: "https://github.com/Mouam001/vroomdata",
    },
];
