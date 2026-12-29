import { Link } from "react-router-dom";

import { GOLD } from "../utils/constants";
import {
  AboutWrapper,
  HeaderDiamond,
  PanelDivider,
  PanelHeader,
  ProfilePanel,
  SectionContainer,
  StoryText,
} from "./About.css";
import Layout from "./Layout";

function NotFound() {
  return (
    <Layout pageName="Not Found">
      <AboutWrapper>
        <ProfilePanel>
          <PanelHeader>
            <HeaderDiamond>◆</HeaderDiamond>
            Uncharted Territory
            <HeaderDiamond>◆</HeaderDiamond>
          </PanelHeader>
          <PanelDivider />
          <SectionContainer>
            <StoryText>
              This page doesn't exist.{" "}
              <Link to="/" style={{ color: GOLD.primary }}>
                Return home
              </Link>{" "}
              or{" "}
              <Link to="/projects" style={{ color: GOLD.primary }}>
                see my projects
              </Link>
              .
            </StoryText>
          </SectionContainer>
        </ProfilePanel>
      </AboutWrapper>
    </Layout>
  );
}

export default NotFound;
