import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client";
import NavButtons from "../Nav/NavButtons";
import ScrollButtons from "../Nav/ScrollButtons";
import { QUERY_GALLERY, QUERY_GALLERY_YEARS } from "../../utils/queries";

export default function GalleryID() {
  const { id, category, year } = useParams();
  const navigate = useNavigate();

  const variables = { id: parseInt(id, 10), display: true };
  const { loading, error, data } = useQuery(QUERY_GALLERY, { variables });
  const { loading: loadingYears, data: yearsData } = useQuery(
    QUERY_GALLERY_YEARS,
    {
      variables: { display: true },
    }
  );

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImg, setCurrentImg] = useState("");
  const [allImages, setAllImages] = useState([]);
  const [altText, setAltText] = useState("");

  if (loading || loadingYears) return <div>Loading...</div>;

  const work = data?.gallery[0];
  const years = yearsData?.gallery || [];

  const openLightbox = () => {
    if (!work) return;

    const pri = `http://joegallina.com/portfolio/charisma-react/gallery/${work.primary_img}`;
    const det = work.detail_imgs.map(
      (filename) =>
        `http://joegallina.com/portfolio/charisma-react/gallery/${filename}`
    );

    setAllImages([pri, ...det]);
    setCurrentImg(pri);
    setAltText(work.statement);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImg("");
    setAllImages([]);
    setAltText("");
  };

  return (
    <>
      <NavButtons
        activeCat={category}
        activeYear={year}
        years={years}
        basePath="/gallery"
        onCategoryClick={(url) => navigate(url)}
        onYearClick={(url) => navigate(url)}
        id={id}
        showPrevNext={true}
      />

      {!error && !work && (
        <div>No artwork found for ID #{id}. Try the buttons above!</div>
      )}

      {work && (
        <>
          <article className="content" key={work.id}>
            <div className="workInd" data-dbid={work.id}>
              <div className="imgDiv" data-dbid={work.id}>
                <img
                  className="primaryInd"
                  src={`http://joegallina.com/portfolio/charisma-react/gallery/${work.primary_img}`}
                  alt={work.statement}
                  onClick={openLightbox}
                />
              </div>
              <div className="spacerDiv1" />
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
              <div className="spacerDiv2" />
              <div className="statementDiv" data-dbid={work.id}>
                {work.statement}
              </div>
            </div>
          </article>
        </>
      )}

      {lightboxOpen && (
        <div id="lightbox" className="lightbox" onClick={closeLightbox}>
          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="lightbox-close" onClick={closeLightbox}>
              &times;
            </span>
            <img className="lightbox-image" src={currentImg} alt={altText} />
            <div className="spacer" />
            <div className="lightbox-thumbnails">
              {allImages.map((imgSrc, index) => (
                <img
                  key={index}
                  src={imgSrc}
                  alt={altText}
                  onClick={() => setCurrentImg(imgSrc)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
      <ScrollButtons />
    </>
  );
}
