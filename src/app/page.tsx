import Image from "next/image";
import styles from "./page.module.css";
import About from "@/components/About/About";
import Specialties from "@/components/Specialties/Specialties";
import Quote from "@/components/Quote/Quote";

export default function Home() {
  return (
    <main>
        <About />
        <Specialties/>
        <Quote/>
    </main>
  );
}
