import { Hero } from "@/components/hero";
import { Contents } from "@/components/contents";
import { About } from "@/components/about";
import { ProblemShelf } from "@/components/problem-shelf";
import { Services } from "@/components/services";
import { Workshop } from "@/components/workshop";
import { Team } from "@/components/team";
import { Startups } from "@/components/startups";
import { Record } from "@/components/record";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Contents />
      <About />
      <ProblemShelf />
      <Services />
      <Workshop />
      <Team />
      <Startups />
      <Record />
      <Contact />
    </main>
  );
}
