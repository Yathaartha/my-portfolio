import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { useDialog } from "../../hooks/useDialog";
import {
  CONNECTIONS,
  CONSTELLATION_NAMES,
  SKILL_NODES,
  SOFT_SKILL_NODES,
  type SkillCategory,
  type SkillNode,
} from "./skillTreeData";
import {
  BackButton,
  ClosePanelButton,
  ConstellationSection,
  ConstellationTitle,
  ConnectionSvg,
  GlowLine,
  LinesClipWrapper,
  NodeLabel,
  NodeLabelGroup,
  NodeSubtitle,
  NodesContainer,
  NodeWrapper,
  PanelOverlay,
  ProjectDescription,
  ProjectItem,
  ProjectName,
  SidePanel,
  SidePanelLevel,
  SidePanelSection,
  SidePanelTitle,
  SkillTreeContainer,
  SkillTreeContent,
  SkillsColumn,
  StarNode,
} from "./SkillTree.css";

const CONSTELLATION_ORDER: SkillCategory[] = ["anemo", "geo", "electro", "soft"];

interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Lines may reach this far past the visible part of the list */
const LINE_PADDING = 8;

function SkillTree() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const nodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const skillsColumnRef = useRef<HTMLDivElement>(null);

  const panelRef = useDialog<HTMLElement>({
    open: selectedNode !== null,
    onClose: () => setSelectedNode(null),
  });

  /** Measures the skill icons and draws a line between the connected ones */
  const updateLines = useCallback(() => {
    requestAnimationFrame(() => {
      const area = skillsColumnRef.current?.getBoundingClientRect();
      if (!area) return;

      const visibleCenter = (id: string) => {
        const rect = nodeRefs.current.get(id)?.getBoundingClientRect();
        if (!rect) return null;
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const visible =
          x >= area.left - LINE_PADDING &&
          x <= area.right + LINE_PADDING &&
          y >= area.top - LINE_PADDING &&
          y <= area.bottom + LINE_PADDING;
        return visible ? { x, y } : null;
      };

      setLines(
        CONNECTIONS.flatMap(({ from, to }) => {
          const a = visibleCenter(from);
          const b = visibleCenter(to);
          return a && b ? [{ x1: a.x, y1: a.y, x2: b.x, y2: b.y }] : [];
        }),
      );
    });
  }, []);

  useEffect(() => {
    const timer1 = setTimeout(updateLines, 150);
    const timer2 = setTimeout(updateLines, 1200);
    window.addEventListener("resize", updateLines);
    const skillsEl = skillsColumnRef.current;
    if (skillsEl) {
      skillsEl.addEventListener("scroll", updateLines);
    }
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener("resize", updateLines);
      skillsEl?.removeEventListener("scroll", updateLines);
    };
  }, [updateLines, selectedNode]);

  const [viewport, setViewport] = useState({ w: 1920, h: 1080 });
  useEffect(() => {
    const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const allNodes = [...SKILL_NODES, ...SOFT_SKILL_NODES];
  const nodesByCategory = CONSTELLATION_ORDER.reduce(
    (acc, cat) => ({ ...acc, [cat]: allNodes.filter((n) => n.category === cat) }),
    {} as Record<SkillCategory, SkillNode[]>
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: { delay: i * 0.08, duration: 0.4 },
    }),
  };

  return (
    <SkillTreeContainer>
      {!selectedNode && (
        <BackButton type="button" onClick={() => {
            // "default" means this is the first page of the visit
            if (location.key === "default") navigate("/");
            else navigate(-1);
          }}>
          ← Back
        </BackButton>
      )}

      <SkillTreeContent>
        <LinesClipWrapper>
          <ConnectionSvg
            viewBox={`0 0 ${viewport.w} ${viewport.h}`}
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}>
            {lines.map((line, i) => (
              <GlowLine key={i} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} />
            ))}
          </ConnectionSvg>
        </LinesClipWrapper>
        <SkillsColumn ref={skillsColumnRef}>
          {CONSTELLATION_ORDER.map((category) => (
            <ConstellationSection key={category} $category={category}>
              <ConstellationTitle>{CONSTELLATION_NAMES[category]}</ConstellationTitle>
              <NodesContainer>
                {nodesByCategory[category].map((node, idx) => (
                  <motion.div
                    key={node.id}
                    custom={idx}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    style={{ position: "relative", zIndex: 1 }}>
                    <NodeWrapper>
                      <NodeLabelGroup>
                        <NodeLabel>{node.name}</NodeLabel>
                        <NodeSubtitle>Level {node.level}/{node.maxLevel}</NodeSubtitle>
                      </NodeLabelGroup>
                      <StarNode
                        ref={(el) => {
                          if (el) nodeRefs.current.set(node.id, el);
                          else nodeRefs.current.delete(node.id);
                        }}
                        type="button"
                        aria-label={`${node.name}, level ${node.level} of ${node.maxLevel}`}
                        onClick={() => setSelectedNode(node)}>
                        {node.icon}
                      </StarNode>
                    </NodeWrapper>
                  </motion.div>
                ))}
              </NodesContainer>
            </ConstellationSection>
          ))}
        </SkillsColumn>
      </SkillTreeContent>

      {selectedNode && (
        <>
          <PanelOverlay
            onClick={() => setSelectedNode(null)}
            aria-hidden="true"
          />
          <SidePanel
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedNode.name} details`}
            tabIndex={-1}>
            <ClosePanelButton type="button" onClick={() => setSelectedNode(null)} aria-label="Close panel">
              ×
            </ClosePanelButton>
          <SidePanelTitle>{selectedNode.name}</SidePanelTitle>
          <SidePanelLevel>
            Level {selectedNode.level} / {selectedNode.maxLevel}
          </SidePanelLevel>
          <SidePanelSection>Projects</SidePanelSection>
          {selectedNode.projects.map((proj) => (
            <ProjectItem key={proj.name}>
              <ProjectName>{proj.name}</ProjectName>
              <ProjectDescription>{proj.description}</ProjectDescription>
            </ProjectItem>
          ))}
          </SidePanel>
        </>
      )}
    </SkillTreeContainer>
  );
}

export default SkillTree;
