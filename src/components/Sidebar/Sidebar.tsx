import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import backIcon from "../../assets/icons/back-arrow.png";
import { useDialog } from "../../hooks/useDialog";
import { ResumeModal } from "./ResumeModal";
import copyIcon from "../../assets/icons/copy.png";
import profilePicture from "../../assets/images/dummy-profile-pic.webp";
import {
    BackButton, BioSection, BotSide, CardGrid, Container, CopyButton, DegreeTooltip,
    ExperienceSection, InfoSection, MailSection, MainPanel, MailText, NameSection, PictureSection, PicWrapper,
    ProfilePicture, SchoolLabel, SchoolName, SchoolNameRow, SchoolSection, SidebarContent,
    SideSidebar, TooltipIcon, TopSide
} from "./Sidebar.css";
import { SidebarCard } from "./SidebarCard";
import { SIDEBAR_CARDS, sidebarCardIcons } from "./sidebarCardData";

export const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}) => {
  const navigate = useNavigate();
  const [degreeTooltipOpen, setDegreeTooltipOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const degreeTooltipRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useDialog<HTMLElement>({
    open: sidebarOpen,
    onClose: () => {
      // Escape closes the degree note first, if it's showing
      if (degreeTooltipOpen) setDegreeTooltipOpen(false);
      else setSidebarOpen(false);
    },
  });

  useEffect(() => {
    if (!degreeTooltipOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        degreeTooltipRef.current &&
        !degreeTooltipRef.current.contains(e.target as Node)
      ) {
        setDegreeTooltipOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [degreeTooltipOpen]);

  return (
    <SidebarContent
      ref={sidebarRef}
      $open={sidebarOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      tabIndex={-1}>
      <Container direction="row">
        <SideSidebar>
          <BackButton
            type="button"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}>
            <img src={backIcon} alt="" />
          </BackButton>
        </SideSidebar>
        <MainPanel direction="column">
          <TopSide>
            <PictureSection>
              <PicWrapper>
                <ProfilePicture src={profilePicture} alt="" />
              </PicWrapper>
              <MailSection>
                <MailText href="mailto:myathaartha@gmail.com">
                  myathaartha@gmail.com
                </MailText>
                <CopyButton
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => {
                    navigator.clipboard.writeText("myathaartha@gmail.com");
                    toast.success("Copied!");
                  }}>
                  <img src={copyIcon} alt="" />
                  <span>Copy</span>
                </CopyButton>
              </MailSection>
            </PictureSection>
            <InfoSection>
              <NameSection>Yathaartha Maharjan</NameSection>
              <BioSection>
                I am a software engineer with a passion for building web
                applications.
              </BioSection>
              <SchoolSection>
                <SchoolLabel>School:</SchoolLabel>
                <SchoolNameRow ref={degreeTooltipRef}>
                  <SchoolName>Clark University</SchoolName>
                  <TooltipIcon
                    type="button"
                    onClick={() => setDegreeTooltipOpen((o) => !o)}
                    aria-label="Show degree"
                    aria-expanded={degreeTooltipOpen}>
                    i
                  </TooltipIcon>
                  {degreeTooltipOpen && (
                    <DegreeTooltip role="status">
                      Masters of Science in Computer Science
                    </DegreeTooltip>
                  )}
                </SchoolNameRow>
              </SchoolSection>
              <ExperienceSection>
                <span>Experience:</span>
                <span>3 years+</span>
              </ExperienceSection>
            </InfoSection>
          </TopSide>
          <BotSide>
            <CardGrid>
              {SIDEBAR_CARDS.map(({ text, iconKey, path }) => (
                <SidebarCard
                  key={text}
                  icon={sidebarCardIcons[iconKey]}
                  text={text}
                  onClick={() => {
                    if (!path) {
                      setResumeModalOpen(true);
                      return;
                    }
                    navigate(path);
                    setSidebarOpen(false);
                  }}
                />
              ))}
            </CardGrid>
          </BotSide>
        </MainPanel>
      </Container>
      {resumeModalOpen &&
        createPortal(
          <ResumeModal onClose={() => setResumeModalOpen(false)} />,
          document.body
        )}
    </SidebarContent>
  );
};

