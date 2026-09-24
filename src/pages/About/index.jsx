import AboutView from "./view";
import {about, projects} from "./data";

export default function About() {
    return <AboutView about={about} projects={projects}/>;
}
