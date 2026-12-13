import { createFileRoute } from "@tanstack/react-router";
import { homeStructuredData, pageSeo, siteDescription } from "@/utils/seo";
import { HeroContainer } from "@/containers/HeroContainer";
import { AboutContainer } from "@/containers/AboutContainer";
import { SelectedWorkContainer } from "@/containers/SelectedWorkContainer";
import { SkillsContainer } from "@/containers/SkillsContainer";
import { ExperienceContainer } from "@/containers/ExperienceContainer";
import { ContactContainer } from "@/containers/ContactContainer";

export const Route = createFileRoute("/")({
  head: () =>
    pageSeo({
      title: "Abdullah Nasir — React & React Native Developer",
      description: siteDescription,
      path: "/",
      structuredData: homeStructuredData(),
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
