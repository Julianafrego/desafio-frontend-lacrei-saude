import About from "@/components/About/About";
import Specialties from "@/components/Specialties/Specialties";
import Quote from "@/components/Quote/Quote";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
        <About />
        <Specialties/>
        <Quote/>
    </main>
  );
}
