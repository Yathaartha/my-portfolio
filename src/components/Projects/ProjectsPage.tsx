import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useDialog } from "../../hooks/useDialog";
import { PROJECT_CATEGORIES, PROJECTS } from "./projectsData";
import {
  AttributeItem,
  AttributeName,
  AttributesLabel,
  AttributeValue,
  CardIcon,
  CardImage,
  CardNameBar,
  CategoryButton,
  ContentWrapper,
  DetailCloseButton,
  DetailContent,
  DetailImage,
  DetailLinks,
  DetailPanel,
  DetailProjectIcon,
  DetailRarity,
  DetailTitle,
  ExchangeButton,
  GridArea,
  LeftSidebar,
  LoreLabel,
  LoreText,
  ProjectCard,
  ProjectGrid,
  ProjectsContainer,
  TimerBar,
} from "./ProjectsPage.css";

import type { Project, ProjectCategory } from "./projectsData";
const RARITY_STARS: Record<number, string> = {
  3: "★★★",
  4: "★★★★",
  5: "★★★★★",
};

function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory: ProjectCategory =
    PROJECT_CATEGORIES.find(({ key }) => key === searchParams.get("category"))
      ?.key ?? "featured";
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const detailRef = useDialog<HTMLElement>({
    open: selectedProject?.id ?? false,
    onClose: () => setSelectedProject(null),
    trapFocus: false,
  });

  const filteredProjects =
    activeCategory === "featured"
      ? PROJECTS.filter((p) => p.category === "featured")
      : activeCategory === "webDev"
        ? PROJECTS.filter((p) => p.category === "webDev")
        : activeCategory === "machineLearning"
          ? PROJECTS.filter((p) => p.category === "machineLearning")
          : PROJECTS.filter((p) => p.category === "archives");

  const getAttributeLabel = (index: number) => {
    if (index === 0) return "Primary Element";
    if (index === 1) return "Secondary";
    return `Talent ${index + 1}`;
  };

  return (
    <ProjectsContainer>
      <TimerBar>Projects</TimerBar>

      <LeftSidebar $covered={selectedProject !== null} aria-label="Categories">
        {PROJECT_CATEGORIES.map(({ key, label }) => (
          <CategoryButton
            key={key}
            type="button"
            $active={activeCategory === key}
            aria-pressed={activeCategory === key}
            onClick={() => setSearchParams({ category: key }, { replace: true })}>
            {label}
          </CategoryButton>
        ))}
      </LeftSidebar>

      <ContentWrapper>
        <GridArea
          as={motion.div}
          $covered={selectedProject !== null}
          initial={false}
          animate={{
            flex: selectedProject ? "0 0 60%" : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}>
          <ProjectGrid>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                type="button"
                $rarity={project.rarity}
                onClick={() => setSelectedProject(project)}>
                {project.image ? (
                  <CardImage
                    src={project.image}
                    alt=""
                    style={{ objectPosition: project.imagePosition }}
                  />
                ) : (
                  <CardIcon aria-hidden="true">{project.icon}</CardIcon>
                )}
                <CardNameBar>{project.name}</CardNameBar>
              </ProjectCard>
            ))}
          </ProjectGrid>
        </GridArea>

        <AnimatePresence mode="wait">
          {selectedProject && (
            <DetailPanel
              as={motion.aside}
              ref={detailRef}
              tabIndex={-1}
              aria-label={`${selectedProject.name} details`}
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}>
              <DetailContent>
                <DetailCloseButton
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close panel">
                  ×
                </DetailCloseButton>
                {selectedProject.image ? (
                  <DetailImage
                    src={selectedProject.image}
                    alt={`Screenshot of ${selectedProject.name}`}
                  />
                ) : (
                  <DetailProjectIcon aria-hidden="true">{selectedProject.icon}</DetailProjectIcon>
                )}
                <DetailTitle>{selectedProject.name}</DetailTitle>
                <DetailRarity>
                  {RARITY_STARS[selectedProject.rarity]} Rarity
                </DetailRarity>

                <LoreLabel>Lore</LoreLabel>
                <LoreText>{selectedProject.description}</LoreText>

                <AttributesLabel>Attributes</AttributesLabel>
                {selectedProject.techStack.map((tech, idx) => (
                  <AttributeItem key={tech}>
                    <AttributeName>{getAttributeLabel(idx)}:</AttributeName>
                    <AttributeValue>{tech}</AttributeValue>
                  </AttributeItem>
                ))}

                <DetailLinks>
                  {selectedProject.demoUrl && (
                    <ExchangeButton
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      Live Demo
                    </ExchangeButton>
                  )}
                  {selectedProject.codeUrl && (
                    <ExchangeButton
                      $secondary={Boolean(selectedProject.demoUrl)}
                      href={selectedProject.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      Source Code
                    </ExchangeButton>
                  )}
                </DetailLinks>
              </DetailContent>
            </DetailPanel>
          )}
        </AnimatePresence>
      </ContentWrapper>
    </ProjectsContainer>
  );
}

export default ProjectsPage;

