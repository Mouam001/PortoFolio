import HomeView from "./view";
import profileImg from "../../assets/profile.jpg";
import cvFile from "../../assets/CV_Mouammar_Soule.pdf";

import About from "../About";
import Formations from "../Formations";
import Skills from "../Skills";
import Services from "../Services";
import Vie from "../Vie";
import Contact from "../Contact";

export default function Home() {
    const profile = {
        name: "Mouammar Soulé",
        role: "Ingénieur Logiciel | Applications Web & Cloud",
        availability: "Ouvert aux opportunités en développement logiciel / Full Stack",
        description: `Ingénieur logiciel avec 3 ans d’expérience, orienté développement Full Stack, applications métiers et solutions web durables, avec une double compétence en développement et support IT.
Mon expérience chez IDEA m’a permis de concevoir, développer et maintenir des applications web et des outils métier, tout en assurant la gestion du parc informatique et le support utilisateurs.
Attaché à la qualité, à la fiabilité et à la pérennité des solutions, mon objectif est de créer des outils digitaux adaptés aux besoins opérationnels et à forte valeur ajoutée.`,
        location: "France",
        experience: "3 ans d’expérience",
        image: profileImg,
        cv: cvFile,
    };

    return (
        <>
            
            <section id="home">
                <HomeView profile={profile} />
            </section>
            
            <section id="about">
                <About />
            </section>

            <section id="services">
                <Services />
            </section>
            
            <section id="formations">
                <Formations />
            </section>
            
            <section id="skills">
                <Skills />
            </section>
            
            <section id="vie">
                <Vie />
            </section>
            
            <section id="contact">
                <Contact />
            </section>
        </>
    );
}
