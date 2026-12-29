import { useState } from "react";
import { createPortal } from "react-dom";

import { ResumeModal } from "./components/Sidebar/ResumeModal";
import {
  Intro,
  IntroActions,
  IntroDivider,
  IntroName,
  IntroPitch,
  IntroRole,
  IntroWrapper,
  NoBreak,
  PrimaryAction,
  SecondaryAction,
} from "./Homepage.css";
import Layout from "./pages/Layout";

function Homepage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <Layout pageName="Home">
      <IntroWrapper>
        <Intro>
          <IntroRole>Full-Stack Developer</IntroRole>
          <IntroName>Yathaartha Maharjan</IntroName>
          <IntroDivider />
          <IntroPitch>
            I'm building a cross-border payments platform as{" "}
            <NoBreak>co-founder</NoBreak> of Elytra Global. I also make things like a live 3D map of Boston's
            trains, buses, and ferries.
          </IntroPitch>
          <IntroActions>
            <PrimaryAction to="/projects">View Projects</PrimaryAction>
            <SecondaryAction type="button" onClick={() => setResumeOpen(true)}>
              Resume
            </SecondaryAction>
          </IntroActions>
        </Intro>
      </IntroWrapper>
      {resumeOpen &&
        createPortal(
          <ResumeModal onClose={() => setResumeOpen(false)} />,
          document.body,
        )}
    </Layout>
  );
}

export default Homepage;
