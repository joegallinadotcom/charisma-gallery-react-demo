import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { QUERY_DISPLAYED_WORK_IDS } from "../../utils/queries";

export default function PrevNext({ id }) {
  const currentID = Number(id);

  const { loading, error, data } = useQuery(QUERY_DISPLAYED_WORK_IDS);

  if (loading) return null;
  if (error) return null;

  const visibleIDs = data?.gallery
    .map((work) => Number(work.id))
    .sort((a, b) => a - b);

  const currentIndex = visibleIDs.indexOf(currentID);
  if (currentIndex === -1) return null;

  const prevID = currentIndex > 0 ? visibleIDs[currentIndex - 1] : null;
  const nextID =
    currentIndex < visibleIDs.length - 1 ? visibleIDs[currentIndex + 1] : null;

  return (
    <div className="navBtns">
      <div id="prevDiv">
        {prevID && (
          <Link
            id="prevBtn"
            className="navBtn"
            to={`/gallery/${prevID}`}
            alt="Previous Work"
          >
            ⬅️
          </Link>
        )}
      </div>
      <div id="nextDiv">
        {nextID && (
          <Link
            id="nextBtn"
            className="navBtn"
            to={`/gallery/${nextID}`}
            alt="Next Work"
          >
            ➡️
          </Link>
        )}
      </div>
    </div>
  );
}
