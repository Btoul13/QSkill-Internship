import Hero from "../components/Hero";
import Services from "../components/Services";
import Projects from "../components/Projects";
import TeamIntro from "../components/TeamIntro";

export default function Home() {
    return (
        <div className="space-y-20">
            <Hero />
            <Services />
            <Projects />
            <TeamIntro />
        </div>
    );
}
