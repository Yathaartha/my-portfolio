import styled from "styled-components";

import bgPoster from "../assets/media/bg-poster.webp?url";
import cornerSparkleIcon from "../assets/icons/corner-sparkle.svg?url";
import { SIDEBAR_WIDTH, SIDEBAR_WIDTH_LANDSCAPE } from "../components/Sidebar/Sidebar.css";
import { DARK, FONT, GOLD, GRAY, MEDIA, NEUTRAL, RGBA } from "../utils/constants";

export const HomepageContainer = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
  /* First frame of the video, shown until it can play */
  background: url(${bgPoster}) no-repeat center center;
  background-size: cover;
`;

export const VideoBackground = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  min-width: 100%;
  min-height: 100%;
  width: 100%;
  height: 100%;
  /* transform: translate(-50%, -50%); */
  object-fit: cover;
  z-index: -1;
`;

/** Vertical space reserved below the content for the floating buttons */
const DOCK_HEIGHT = "88px";
const DOCK_HEIGHT_LANDSCAPE = "calc(56px + env(safe-area-inset-bottom, 0px))";

/** Upright phones: menu and social icons in a top strip, buttons in a bottom one */
const TOP_STRIP_PORTRAIT = "64px";
const DOCK_HEIGHT_PORTRAIT = "calc(70px + env(safe-area-inset-bottom, 0px))";
const DOCK_BOTTOM_PORTRAIT = "calc(12px + env(safe-area-inset-bottom, 0px))";

interface DockedProps {
  $docked?: boolean;
}

export const PageButton = styled.button<DockedProps & { $alone?: boolean }>`
  position: absolute;
  bottom: ${(p) => (p.$docked ? "16px" : "48px")};
  left: 50%;
  min-width: 250px;
  transform: translateX(-50%);
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px 32px;
  background: ${RGBA.slateMuted(0.78)};
  border: none;
  border-top: 1px solid ${DARK.slate};
  border-bottom: 1px solid ${DARK.slate};
  border-radius: 2px;
  color: #e8e8e8;
  font-family: ${FONT.primary};
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  backdrop-filter: blur(2px);
  &:hover {
    background: ${RGBA.slateMuted(0.85)};
  }

  ${MEDIA.mobileLandscape} {
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    min-width: 170px;
    padding: 8px 28px;
    font-size: 14px;
  }

  ${MEDIA.mobilePortrait} {
    /* Shares the bottom strip with "Contact Me", unless that is hidden */
    bottom: ${DOCK_BOTTOM_PORTRAIT};
    left: ${(p) => (p.$alone ? "16px" : "148px")};
    right: 16px;
    min-width: 0;
    height: 46px;
    padding: 0 20px 0 40px;
    transform: none;
    font-size: 16px;
  }
`;

export const DiamondIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: ${NEUTRAL.offWhite};
  transform: rotate(45deg);
  box-shadow: 0 0 0 1px ${RGBA.slate(0.3)};
  position: absolute;
  left: 20px;

  ${MEDIA.mobileLandscape} {
    width: 14px;
    height: 14px;
    left: 14px;
  }
`;

export const Checkmark = styled.svg`
  transform: rotate(-45deg);
  width: 20px;
  height: 20px;

  ${MEDIA.mobileLandscape} {
    width: 14px;
    height: 14px;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${RGBA.black(0.5)};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;

  ${MEDIA.mobileLandscape} {
    /* Let tall modals scroll instead of being cut off on short screens */
    overflow-y: auto;
    padding: 20px;

    & > * {
      margin: auto;
    }
  }

  ${MEDIA.mobilePortrait} {
    overflow-y: auto;
    padding: 20px;

    & > * {
      margin: auto;
    }
  }
`;

export const ModalContainer = styled.div`
  /* background: rgba(44, 54, 71, 0.95); */
  /* border: 2px solid #d4af37; */
  /* border-radius: 8px; */
  /* padding: 24px; */
  min-width: 380px;
  /* box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5); */
  /* position: relative; */
  background-color: ${DARK.slateBlue};
  border: 2px solid ${GRAY.medium};

  /* The "Carved" Highlight */
  box-shadow: inset 0 0 0 1px ${GRAY.light};

  filter: drop-shadow(0 0 10px ${RGBA.black(0.5)});

  position: relative;
  padding: 20px;
  &::before {
    content: "";
    position: absolute;
    /* Pull it in slightly from the edges */
    top: 2px;
    left: 2px;
    right: 2px;
    bottom: 2px;

    /* The "Engraved" line */
    border: 1px solid ${GRAY.input};
    pointer-events: none; /* Make sure it doesn't block clicks */
    opacity: 0.6;
  }

  ${MEDIA.mobileLandscape} {
    min-width: min(360px, calc(100vw - 40px));
    padding: 14px 16px;
  }

  ${MEDIA.mobilePortrait} {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    max-width: 420px;
  }
`;

export const ModalTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
  color: ${GOLD.cream};
  font-size: 18px;
  font-weight: 700;
  font-family: ${FONT.primary};

  ${MEDIA.mobileLandscape} {
    gap: 10px;
    margin-bottom: 14px;
    font-size: 15px;
  }
`;

export const TitleDivider = styled.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(180, 155, 100, 0.4) 30%,
    rgba(180, 155, 100, 0.4) 70%,
    transparent
  );
  margin-bottom: 24px;
  margin-top: -16px;

  ${MEDIA.mobileLandscape} {
    margin-top: -8px;
    margin-bottom: 12px;
  }
`;

export const TitleDecoration = styled.span`
  font-size: 12px;
  opacity: 0.8;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  color: ${GOLD.cream};
  font-size: 20px;
  cursor: pointer;
  padding: 4px;
  line-height: 1;
  width: 32px;
  height: 32px;

  &:hover {
    opacity: 0.8;
  }

  ${MEDIA.mobileLandscape} {
    top: 8px;
    right: 8px;
    width: 28px;
    height: 28px;
  }
`;

export const NavList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${MEDIA.mobileLandscape} {
    gap: 5px;
  }
`;

export const NavItem = styled.button<{ $selected?: boolean }>`
  display: grid;
  grid-template-columns: 20px 1fr;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 15px;
  /* margin-bottom: 8px; */
  margin: 0;
  background: ${RGBA.white(0.05)};
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: 1px solid ${RGBA.white(0.1)};
  border-right: none;
  border-left: none;

  transition: all 0.2s ease;
  font-family: ${FONT.primary};
  font-size: 1.1rem;
  color: ${RGBA.white(0.9)};
  cursor: pointer;

  &:hover {
    background: ${RGBA.white(0.15)};
    border-color: ${RGBA.white(0.3)};
    box-shadow: 0 0 15px ${RGBA.white(0.05)};
  }

  &.selected {
    background: ${RGBA.white(0.08)};
    border: 2px solid ${GOLD.cream};
    color: ${GOLD.creamLight};
    box-shadow: inset 0 0 10px ${RGBA.creamLight(0.1)};
  }

  ${MEDIA.mobileLandscape} {
    padding: 6px 14px;
    font-size: 0.95rem;
    line-height: 1.3;
  }
`;

export const DiamondOutline = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 2px solid #d4af37;
  transform: rotate(45deg);
  flex-shrink: 0;
`;

export const DiamondCheck = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  background: ${NEUTRAL.offWhite};
  transform: rotate(45deg);
  flex-shrink: 0;
  box-shadow: 0 0 0 1px ${RGBA.goldPrimary(0.5)};
`;

export const NavItemCheckmark = styled.svg`
  transform: rotate(-45deg);
  width: 10px;
  height: 10px;
`;

export const Corner = styled.div`
  position: absolute;
  width: 30px;
  height: 30px;
  background-image: url("${cornerSparkleIcon}");
  background-size: contain;
  background-repeat: no-repeat;
  &.top-left {
    top: -10px;
    left: -10px;
    transform: rotate(180deg);
  }
  &.top-right {
    top: -10px;
    right: -10px;
    transform: rotate(-90deg);
  }
  &.bottom-left {
    bottom: -10px;
    left: -10px;
    transform: rotate(90deg);
  }
  &.bottom-right {
    bottom: -10px;
    right: -10px;
  }
`;

export const HamburgerButton = styled.button`
  position: absolute;
  top: 16px;
  left: 16px;
  width: 80px;
  height: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  z-index: 100;
  /* backdrop-filter: blur(4px); */

  img {
    width: 80px;
    height: 80px;
    object-fit: contain;
    padding: 4px;
    filter: drop-shadow(5px 5px 5px rgba(0, 0, 0, 0.5));
  }

  ${MEDIA.mobileLandscape} {
    top: 6px;
    left: calc(6px + env(safe-area-inset-left, 0px));
    width: 52px;
    height: 52px;

    img {
      width: 52px;
      height: 52px;
    }
  }

  ${MEDIA.mobilePortrait} {
    top: 6px;
    left: 10px;
    width: 52px;
    height: 52px;

    img {
      width: 52px;
      height: 52px;
    }
  }
`;

export const SidebarOverlay = styled.div<{ $open?: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: ${SIDEBAR_WIDTH};
  /* background: rgba(0, 0, 0, 0.4); */
  z-index: 499;
  /* opacity: ${(p) => (p.$open ? 1 : 0)}; */
  pointer-events: ${(p) => (p.$open ? "auto" : "none")};
  transition: opacity 1s ease;

  ${MEDIA.mobileLandscape} {
    left: ${SIDEBAR_WIDTH_LANDSCAPE};
  }
`;

/** First stop for the Tab key; stays out of sight until focused */
export const SkipLink = styled.button`
  position: absolute;
  top: 12px;
  left: 50%;
  z-index: 200;
  padding: 10px 20px;
  background: ${DARK.slate};
  border: none;
  border-radius: 6px;
  color: ${GOLD.cream};
  font-family: ${FONT.primary};
  font-size: 16px;
  transform: translate(-50%, -80px);

  &:focus {
    transform: translate(-50%, 0);
  }
`;

export const MainContent = styled.main<DockedProps>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: ${(p) => (p.$docked ? DOCK_HEIGHT : 0)};
  overflow: auto;
  z-index: 0;
  font-family: ${FONT.primary};

  ${MEDIA.mobileLandscape} {
    bottom: ${(p) => (p.$docked ? DOCK_HEIGHT_LANDSCAPE : 0)};
  }

  ${MEDIA.mobilePortrait} {
    top: ${(p) => (p.$docked ? TOP_STRIP_PORTRAIT : 0)};
    bottom: ${(p) => (p.$docked ? DOCK_HEIGHT_PORTRAIT : 0)};
  }
`;

/** Opens the page menu from the Projects title bar */
export const ProjectsMenuButton = styled.button`
  position: absolute;
  top: 8px;
  left: 12px;
  padding: 6px 16px;
  background: ${DARK.slateBlue};
  border: 1px solid ${GOLD.border};
  border-radius: 4px;
  color: ${GOLD.cream};
  font-family: ${FONT.primary};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${DARK.slate};
  }

  ${MEDIA.mobileLandscape} {
    top: 5px;
    left: calc(8px + env(safe-area-inset-left, 0px));
    padding: 3px 12px;
    font-size: 13px;
  }

  ${MEDIA.mobilePortrait} {
    top: 7px;
    left: 10px;
    padding: 5px 12px;
  }
`;

export const ContactMeButton = styled.button<DockedProps>`
  position: absolute;
  bottom: ${(p) => (p.$docked ? "16px" : "48px")};
  left: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  border-radius: 50px;
  background: white;
  color: ${NEUTRAL.black};
  border: none;
  font-family: ${FONT.primary};
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  box-shadow: 0 2px 8px ${RGBA.black(0.15)};
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 16px ${RGBA.black(0.25)};
  }

  ${MEDIA.mobileLandscape} {
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    left: calc(12px + env(safe-area-inset-left, 0px));
    padding: 8px 16px;
    font-size: 12px;
  }

  ${MEDIA.mobilePortrait} {
    bottom: ${DOCK_BOTTOM_PORTRAIT};
    left: 16px;
    width: 120px;
    height: 46px;
    padding: 0;
  }
`;

export const ContactFormModal = styled(ModalContainer)`
  min-width: 400px;
  max-width: 90vw;

  ${MEDIA.mobileLandscape} {
    box-sizing: border-box;
    min-width: 0;
    width: min(560px, calc(100vw - 40px));
  }

  ${MEDIA.mobilePortrait} {
    min-width: 0;
    max-width: 420px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${MEDIA.mobileLandscape} {
    /* Name + email side by side so the whole form fits a short screen */
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 12px;

    & > :nth-child(n + 3) {
      grid-column: 1 / -1;
    }
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  ${MEDIA.mobileLandscape} {
    gap: 4px;
  }
`;

export const FormLabel = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: ${GOLD.cream};
  font-family: ${FONT.primary};

  ${MEDIA.mobileLandscape} {
    font-size: 12px;
  }
`;

export const FormInput = styled.input`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 10px 14px;
  background: ${RGBA.white(0.1)};
  border: 1px solid ${RGBA.white(0.2)};
  border-radius: 4px;
  color: #e8e8e8;
  font-size: 14px;
  font-family: ${FONT.primary};

  &::placeholder {
    color: ${RGBA.white(0.5)};
  }

  &:focus {
    border-color: ${GOLD.primary};
  }

  ${MEDIA.mobileLandscape} {
    padding: 6px 12px;
    font-size: 16px;
  }

  ${MEDIA.mobilePortrait} {
    font-size: 16px;
  }
`;

export const FormTextarea = styled.textarea`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 10px 14px;
  background: ${RGBA.white(0.1)};
  border: 1px solid ${RGBA.white(0.2)};
  border-radius: 4px;
  color: #e8e8e8;
  font-size: 14px;
  font-family: ${FONT.primary};
  min-height: 120px;
  resize: vertical;

  &::placeholder {
    color: ${RGBA.white(0.5)};
  }

  &:focus {
    border-color: ${GOLD.primary};
  }

  ${MEDIA.mobileLandscape} {
    padding: 6px 12px;
    font-size: 16px;
    min-height: 64px;
  }

  ${MEDIA.mobilePortrait} {
    font-size: 16px;
  }
`;

export const SubmitButton = styled.button`
  box-sizing: border-box;
  width: 100%;
  padding: 12px 24px;
  background: ${RGBA.goldPrimary(0.4)};
  border: 1px solid ${GOLD.primary};
  border-radius: 4px;
  color: ${GOLD.cream};
  font-size: 16px;
  font-weight: 600;
  font-family: ${FONT.primary};
  cursor: pointer;

  &:hover {
    background: ${RGBA.goldPrimary(0.6)};
  }

  ${MEDIA.mobileLandscape} {
    padding: 8px 20px;
    font-size: 14px;
  }
`;

export const SocialIcons = styled.div<DockedProps>`
  position: absolute;
  bottom: ${(p) => (p.$docked ? "16px" : "48px")};
  right: 48px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;

  ${MEDIA.mobileLandscape} {
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    right: calc(12px + env(safe-area-inset-right, 0px));
    gap: 8px;
  }

  ${MEDIA.mobilePortrait} {
    top: 14px;
    right: 16px;
    bottom: auto;
    flex-direction: row;
  }
`;

export const SocialIconLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  color: ${NEUTRAL.black};
  box-shadow: 0 2px 8px ${RGBA.black(0.15)};
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 16px ${RGBA.black(0.25)};
  }

  svg {
    width: 20px;
    height: 20px;
  }

  ${MEDIA.mobileLandscape} {
    width: 32px;
    height: 32px;

    svg {
      width: 16px;
      height: 16px;
    }
  }

  ${MEDIA.mobilePortrait} {
    width: 36px;
    height: 36px;
  }
`;

