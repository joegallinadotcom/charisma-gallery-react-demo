import React from "react";
import PrevNext from "./PrevNext";

export default function NavButtons({
  activeCat,
  activeYear,
  years = [],
  id = null,
  onCategoryClick,
  onYearClick,
  showPrevNext = false,
  basePath = "gallery",
}) {
  const categories = ["newest", "oldest", "updated"];

  return (
    <div className="buttons">
      <div className="stcBtns">
        {categories.map((category) => (
          <button
            key={category}
            className={`typeBtn ${activeCat === category ? "active" : ""}`}
            onClick={() => onCategoryClick(`${basePath}/by/${category}`)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="dynBtns">
        {years.length === 0 ? (
          <p>Buttons coming right up...</p>
        ) : (
          [...new Set(years.map(({ year }) => year))]
            .sort((a, b) => b - a)
            .map((year) => (
              <button
                key={year}
                className={`yearBtn ${+activeYear === +year ? "active" : ""}`}
                onClick={() => onYearClick(`${basePath}/by/year/${year}`)}
              >
                {year}
              </button>
            ))
        )}
      </div>
      {showPrevNext && <PrevNext id={id} />}
    </div>
  );
}
