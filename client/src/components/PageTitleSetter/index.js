import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function PageTitleSetter({ navCategories }) {
  const location = useLocation();

  useEffect(() => {
    let title = "Charisma Gallery × Welcome";

    const match = navCategories.find((cat) => cat.url === location.pathname);
    if (match) {
      title = `Charisma Gallery × ${match.name}`;
    } else if (location.pathname.startsWith("/admin/about")) {
      title = "Charisma Gallery × Admin × About";
    } else if (location.pathname.startsWith("/admin/gallery")) {
      title = "Charisma Gallery × Admin × Gallery";
    }

    document.title = title;
  }, [location.pathname, navCategories]);

  return null;
}
