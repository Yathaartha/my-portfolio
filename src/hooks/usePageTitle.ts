import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_TITLE = "Yathaartha Maharjan | Full-Stack Developer";

const PAGE_TITLES: Record<string, string> = {
  "/about": "About",
  "/projects": "Projects",
  "/hobbies": "Hobbies",
  "/contact": "Contact",
  "/skill-tree": "Skill Tree",
};

/** Keeps the browser tab's title in step with the current page */
export function usePageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    document.title =
      path === "/"
        ? SITE_TITLE
        : `${PAGE_TITLES[path] ?? "Page Not Found"} | Yathaartha Maharjan`;
  }, [pathname]);
}
