import { Link } from "react-router-dom";
import styled, { css, keyframes } from "styled-components";

import { DARK, FONT, GOLD, MEDIA, RGBA } from "./utils/constants";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const IntroWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 100%;
  /* Bottom space clears the floating page button */
  padding: 96px 24px 132px;

  ${MEDIA.mobileLandscape} {
    padding: 12px 64px 60px;
  }

  ${MEDIA.mobilePortrait} {
    padding: 84px 20px 100px;
  }
`;

export const Intro = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  max-width: 720px;
  text-align: center;
  font-family: ${FONT.primary};
  animation: ${fadeUp} 0.8s ease both;

  /* Soft shade that keeps the text readable over the bright video */
  &::before {
    content: "";
    position: absolute;
    inset: -100px -180px;
    background: radial-gradient(
      closest-side,
      ${RGBA.dark(0.8)} 0%,
      ${RGBA.dark(0.68)} 65%,
      transparent 100%
    );
    z-index: -1;
    pointer-events: none;
  }

  ${MEDIA.mobileLandscape} {
    max-width: 520px;

    &::before {
      inset: -60px -120px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${MEDIA.mobilePortrait} {
    &::before {
      inset: -70px -60px;
    }
  }
`;

export const IntroRole = styled.p`
  margin: 0 0 12px;
  color: ${GOLD.bright};
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 1px;

  ${MEDIA.mobileLandscape} {
    margin-bottom: 4px;
    font-size: 14px;
  }
`;

export const IntroName = styled.h1`
  margin: 0;
  color: ${GOLD.cream};
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 700;
  line-height: 1.1;
  text-shadow: 0 2px 16px ${RGBA.black(0.5)};

  ${MEDIA.mobileLandscape} {
    font-size: 32px;
  }

  ${MEDIA.mobilePortrait} {
    font-size: clamp(26px, 8.4vw, 44px);
  }
`;

export const IntroDivider = styled.div`
  width: 320px;
  max-width: 100%;
  height: 1px;
  margin: 20px 0;
  background: linear-gradient(
    90deg,
    transparent,
    ${GOLD.border} 30%,
    ${GOLD.border} 70%,
    transparent
  );

  ${MEDIA.mobileLandscape} {
    margin: 10px 0;
  }
`;

export const IntroPitch = styled.p`
  max-width: 560px;
  margin: 0 0 28px;
  color: ${GOLD.creamLight};
  font-size: 18px;
  line-height: 1.6;
  text-wrap: balance;
  text-shadow: 0 1px 6px ${RGBA.black(0.7)};

  ${MEDIA.mobileLandscape} {
    margin-bottom: 14px;
    font-size: 14px;
    line-height: 1.5;
  }

  ${MEDIA.mobilePortrait} {
    font-size: 16px;
  }
`;

export const NoBreak = styled.span`
  white-space: nowrap;
`;

export const IntroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;

  ${MEDIA.mobileLandscape} {
    gap: 12px;
  }

  ${MEDIA.mobilePortrait} {
    gap: 12px;
  }
`;

const actionStyles = css`
  box-sizing: border-box;
  min-width: 180px;
  padding: 14px 28px;
  border: 2px solid ${GOLD.cream};
  border-radius: 6px;
  font-family: ${FONT.primary};
  font-size: 16px;
  font-weight: 700;
  line-height: 1.5;
  text-align: center;
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }

  ${MEDIA.mobileLandscape} {
    min-width: 140px;
    padding: 7px 18px;
    font-size: 14px;
  }

  ${MEDIA.mobilePortrait} {
    flex: 1 1 auto;
    min-width: 0;
    padding: 12px 14px;
  }
`;

export const PrimaryAction = styled(Link)`
  ${actionStyles}
  background: ${GOLD.primary};
  color: ${DARK.slate};

  &:hover {
    background: ${GOLD.bright};
    color: ${DARK.slate};
  }
`;

export const SecondaryAction = styled.button`
  ${actionStyles}
  background: ${RGBA.slate(0.7)};
  color: ${GOLD.cream};

  &:hover {
    background: ${RGBA.slate(0.95)};
  }
`;
