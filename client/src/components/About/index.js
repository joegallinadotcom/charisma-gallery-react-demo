import React from "react";
import { useQuery } from "@apollo/client";
import { QUERY_ABOUT } from "../../utils/queries";

export default function About() {
  const { loading, data } = useQuery(QUERY_ABOUT);
  const about = data?.about[0] || [];

  return <div id="about-text">{loading ? "..." : about.content}</div>;
}
