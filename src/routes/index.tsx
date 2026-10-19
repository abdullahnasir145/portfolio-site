import { createFileRoute } from "@tanstack/react-router";
import { HeroContainer } from "@/containers/HeroContainer";
import { AboutContainer } from "@/containers/AboutContainer";
import { SelectedWorkContainer } from "@/containers/SelectedWorkContainer";
import { SkillsContainer } from "@/containers/SkillsContainer";
import { ExperienceContainer } from "@/containers/ExperienceContainer";
import { ContactContainer } from "@/containers/ContactContainer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abdullah Nasir — React & React Native Developer" },
      { name: "description", content: "Portfolio of Abdullah Nasir, building web and mobile apps with React, React Native, Expo and TypeScript." },
      { property: "og:title", content: "Abdullah Nasir — React & React Native Developer" },
      { property: "og:description", content: "Web and mobile apps built with React, React Native, Expo and TypeScript." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroContainer />
      <AboutContainer />
      <SelectedWorkContainer />
      <SkillsContainer />
      <ExperienceContainer />
      <ContactContainer />
    </>
  );
}
