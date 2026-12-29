import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import paimonMenuIcon from "../assets/icons/Icon_Paimon_Menu.png";
import bgVideo from "../assets/media/bg.webm";
import { Sidebar } from "../components/Sidebar/Sidebar";
import { useContactForm } from "../hooks/useContactForm";
import { useDialog } from "../hooks/useDialog";
import {
    Checkmark, CloseButton, ContactFormModal, ContactMeButton, Corner, DiamondCheck, DiamondIcon,
    DiamondOutline, Form, FormGroup, FormInput, FormLabel, FormTextarea, HamburgerButton,
    HomepageContainer, MainContent, ModalContainer, ModalOverlay, ModalTitle, NavItem,
    NavItemCheckmark, NavList, PageButton, ProjectsMenuButton, SidebarOverlay, SkipLink, SocialIconLink, SocialIcons,
    SubmitButton, TitleDecoration, TitleDivider, VideoBackground
} from "./Layout.css";

const PAGES: { path: string; name: string }[] = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/projects", name: "Projects" },
  { path: "/hobbies", name: "Hobbies" },
  { path: "/contact", name: "Contact" },
];

const PAGE_NAMES: Record<string, string> = Object.fromEntries(
  PAGES.map((p) => [p.path, p.name]),
);

/** Visitors who asked for less motion or less data get the still image */
const SKIP_VIDEO =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData === true;

interface LayoutProps {
  pageName?: string;
  children?: React.ReactNode;
}

function Layout({ pageName: propPageName, children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pageName = propPageName ?? PAGE_NAMES[location.pathname] ?? "Home";
  const { handleSubmit, sending } = useContactForm(() =>
    setContactModalOpen(false),
  );
  /** Pages with a scrolling panel keep the floating buttons in a strip below it */
  const docked = location.pathname !== "/";
  const isProjectsPage = location.pathname === "/projects";
  const isContactPage = location.pathname === "/contact";

  const mainRef = useRef<HTMLElement>(null);
  const pageMenuRef = useDialog<HTMLDivElement>({
    open: modalOpen,
    onClose: () => setModalOpen(false),
  });
  const contactRef = useDialog<HTMLDivElement>({
    open: contactModalOpen,
    onClose: () => setContactModalOpen(false),
  });

  // Each page has its own Layout, so this runs once per page change. Skipped on
  // the first page of the visit, where the browser starts at the top anyway.
  const isFirstPage = useRef(location.key === "default");
  useEffect(() => {
    if (!isFirstPage.current) mainRef.current?.focus({ preventScroll: true });
  }, []);

  const handleNavClick = (path: string) => {
    navigate(path);
    setModalOpen(false);
    setSidebarOpen(false);
  };

  return (
    <HomepageContainer>
      <SkipLink type="button" onClick={() => mainRef.current?.focus()}>
        Skip to content
      </SkipLink>
      {/* Projects has its own background, which would hide the video */}
      {!SKIP_VIDEO && !isProjectsPage && (
        <VideoBackground autoPlay loop muted playsInline>
          <source src={bgVideo} type="video/webm" />
        </VideoBackground>
      )}
      {!isProjectsPage && (
        <>
          <HamburgerButton
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={sidebarOpen}>
            <img src={paimonMenuIcon} alt="" />
          </HamburgerButton>
          <SidebarOverlay
            $open={sidebarOpen}
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </>
      )}
      <MainContent
        ref={mainRef}
        tabIndex={-1}
        $docked={docked && !isProjectsPage}>
        {children ?? <Outlet />}
      </MainContent>

      {!isProjectsPage && !isContactPage && (
        <ContactMeButton type="button" $docked={docked} onClick={() => setContactModalOpen(true)}>
          Contact Me
        </ContactMeButton>
      )}

      {contactModalOpen && (
        <ModalOverlay onClick={() => setContactModalOpen(false)}>
          <ContactFormModal
            ref={contactRef}
            role="dialog"
            aria-modal="true"
            aria-label="Get in touch"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}>
            <Corner className="top-left" />
            <Corner className="top-right" />
            <Corner className="bottom-left" />
            <Corner className="bottom-right" />
            <CloseButton
              type="button"
              aria-label="Close"
              onClick={() => setContactModalOpen(false)}>
              <svg viewBox="0 0 24 24" fill="none">
                <line
                  x1="4"
                  y1="4"
                  x2="10"
                  y2="10"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="4"
                  x2="4"
                  y2="8"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="4"
                  x2="8"
                  y2="4"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="4"
                  x2="14"
                  y2="10"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="4"
                  x2="20"
                  y2="8"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="4"
                  x2="16"
                  y2="4"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="20"
                  x2="10"
                  y2="14"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="20"
                  x2="4"
                  y2="16"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="20"
                  x2="8"
                  y2="20"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="14"
                  y2="14"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="20"
                  y2="16"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="16"
                  y2="20"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </CloseButton>
            <ModalTitle>
              <TitleDecoration>◆</TitleDecoration>
              Get in Touch
              <TitleDecoration>◆</TitleDecoration>
            </ModalTitle>
            <TitleDivider />
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <FormLabel htmlFor="contact-name">Name</FormLabel>
                <FormInput
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="contact-email">Email</FormLabel>
                <FormInput
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="contact-message">Message</FormLabel>
                <FormTextarea
                  id="contact-message"
                  name="message"
                  placeholder="Your message..."
                  required
                />
              </FormGroup>
              <SubmitButton type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send"}
              </SubmitButton>
            </Form>
          </ContactFormModal>
        </ModalOverlay>
      )}

      {!isProjectsPage && (
      <SocialIcons $docked={docked}>
        <SocialIconLink
          href="https://www.linkedin.com/in/yathaartha-maharjan/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </SocialIconLink>
        <SocialIconLink
          href="https://github.com/Yathaartha"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </SocialIconLink>
        <SocialIconLink
          href="https://leetcode.com/u/Yathaartha/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="#000000"
            width="800px"
            height="800px"
            viewBox="0 0 24 24"
            role="img">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
          </svg>
        </SocialIconLink>
      </SocialIcons>
      )}

      {isProjectsPage && (
        <ProjectsMenuButton type="button" aria-haspopup="dialog" onClick={() => setModalOpen(true)}>
          ◆ Menu
        </ProjectsMenuButton>
      )}

      {!isProjectsPage && (
        <PageButton type="button" aria-label={`${pageName}, change page`} aria-haspopup="dialog" $docked={docked} $alone={isContactPage} onClick={() => setModalOpen(true)}>
        <DiamondIcon>
          <Checkmark
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2f343a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </Checkmark>
        </DiamondIcon>
        {pageName}
      </PageButton>
      )}

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContainer
            ref={pageMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Select destination"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}>
            <Corner className="top-left"></Corner>
            <Corner className="top-right"></Corner>
            <Corner className="bottom-left"></Corner>
            <Corner className="bottom-right"></Corner>
            <CloseButton type="button" aria-label="Close" onClick={() => setModalOpen(false)}>
              <svg viewBox="0 0 24 24" fill="none">
                <line
                  x1="4"
                  y1="4"
                  x2="10"
                  y2="10"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="4"
                  x2="4"
                  y2="8"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="4"
                  x2="8"
                  y2="4"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />

                <line
                  x1="20"
                  y1="4"
                  x2="14"
                  y2="10"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="4"
                  x2="20"
                  y2="8"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="4"
                  x2="16"
                  y2="4"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />

                <line
                  x1="4"
                  y1="20"
                  x2="10"
                  y2="14"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="20"
                  x2="4"
                  y2="16"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="4"
                  y1="20"
                  x2="8"
                  y2="20"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />

                <line
                  x1="20"
                  y1="20"
                  x2="14"
                  y2="14"
                  stroke="#c8a84b"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="20"
                  y2="16"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="16"
                  y2="20"
                  stroke="#c8a84b"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </CloseButton>
            <ModalTitle>
              <TitleDecoration>◆</TitleDecoration>
              Select Destination
              <TitleDecoration>◆</TitleDecoration>
            </ModalTitle>
            <TitleDivider />
            <NavList>
              {PAGES.map(({ path, name }) => {
                const isSelected = location.pathname === path;
                return (
                  <NavItem
                    key={path}
                    type="button"
                    $selected={isSelected}
                    aria-current={isSelected ? "page" : undefined}
                    className={isSelected ? "selected" : ""}
                    onClick={() => handleNavClick(path)}>
                    {isSelected ? (
                      <DiamondCheck>
                        <NavItemCheckmark
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#2f343a"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </NavItemCheckmark>
                      </DiamondCheck>
                    ) : (
                      <DiamondOutline />
                    )}
                    {name}
                  </NavItem>
                );
              })}
            </NavList>
          </ModalContainer>
        </ModalOverlay>
      )}
    </HomepageContainer>
  );
}

export default Layout;

