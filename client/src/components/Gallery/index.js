import React from "react";
import { useQuery } from "@apollo/client";
import { Link, useParams, useNavigate } from "react-router-dom";
import { QUERY_GALLERY, QUERY_GALLERY_YEARS } from "../../utils/queries";
import NavButtons from "../Nav/NavButtons";
import ScrollButtons from "../Nav/ScrollButtons";

export default function Gallery() {
  const { id, category, year } = useParams();
  const navigate = useNavigate();

  const isId = !!id;
  const isYear = !!year;
  const isCat = !!category;

  let variables = { display: true };
  if (id) variables.id = id;

  if (!isId) {
    if (isYear) {
      variables.year = +year;
      variables.orderBy = "year_DESC";
    } else if (isCat) {
      switch (category) {
        case "newest":
          variables.orderBy = "year_ASC";
          break;
        case "oldest":
          variables.orderBy = "year_DESC";
          break;
        case "updated":
          variables.orderBy = "posted_DESC";
          break;
        default:
          variables.orderBy = "year_DESC";
      }
    } else {
      variables.orderBy = "year_DESC";
    }
  }

  const { loading, data } = useQuery(QUERY_GALLERY, { variables });
  const { data: yearsData } = useQuery(QUERY_GALLERY_YEARS, {
    variables: { display: true },
  });

  const gallery = data?.gallery || [];
  const years = yearsData?.gallery || [];

  const currentIndex = id ? gallery.findIndex((work) => work.id === id) : -1;
  const prevID = currentIndex > 0 ? gallery[currentIndex - 1].id : null;
  const nextID =
    currentIndex >= 0 && currentIndex < gallery.length - 1
      ? gallery[currentIndex + 1].id
      : null;

  if (loading) {
    return <div>...</div>;
  }

  if (isYear && gallery.length === 0) {
    return (
      <>
        <NavButtons
          activeCat={category}
          activeYear={year}
          years={years}
          prevID={prevID}
          nextID={nextID}
          showPrevNext={true}
          basePath="/gallery"
          onCategoryClick={(url) => navigate(url)}
          onYearClick={(url) => navigate(url)}
        />
        <div>No works found for {year}. Try the buttons above!</div>
      </>
    );
  }

  return (
    <>
      <NavButtons
        activeCat={category}
        activeYear={year}
        years={years}
        prevID={prevID}
        nextID={nextID}
        showPrevNext={true}
        basePath="/gallery"
        onCategoryClick={(url) => navigate(url)}
        onYearClick={(url) => navigate(url)}
      />
      <section className="display">
        {gallery.map((work) => (
          <article key={work.id}>
            <div className="content" data-dbid={work.id}>
              <Link
                to={`http://joegallina.com/portfolio/charisma-react/gallery/${work.id}`}
                className="a-over-work"
                data-dbid={work.id}
              >
                <div className="work" data-dbid={work.id}>
                  <div className="imgDiv" data-dbid={work.id}>
                    <img
                      className="primaryImg"
                      src={`http://joegallina.com/portfolio/charisma-react/gallery/${work.primary_img}`}
                      alt={work.statement}
                    />
                  </div>
                  <div className="spacerDiv"></div>
                  <div className="titleDiv" data-dbid={work.id}>
                    Title: {work.title}
                  </div>
                  <div className="mediumDiv" data-dbid={work.id}>
                    Medium: {work.medium}
                  </div>
                  <div className="dimensionsDiv" data-dbid={work.id}>
                    Dimensions: {work.dimensions}
                  </div>
                  <div className="yearDiv" data-dbid={work.id}>
                    Year: {work.year}
                  </div>
                </div>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <ScrollButtons />
    </>
  );
}
