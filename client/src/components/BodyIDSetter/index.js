import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function BodyIDSetter({ navCategories }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const match = navCategories.find((cat) => cat.url === pathname);
    if (match) document.body.id = match.id;
  }, [pathname, navCategories]);

  return null;
}
