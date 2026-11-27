import { PhoneStory } from "@/components/hero/PhoneStory";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Work } from "@/components/sections/Work";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <PhoneStory />
      <About />
      <Experience />
      <Achievements />
      <Work />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}