import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { QUERY_GALLERY, QUERY_GALLERY_YEARS } from "../../../utils/queries";
import NavButtons from "../../Nav/NavButtons";
import NewWorksForm from "./NewWorksForm";
import WorksFormAdmin from "./WorksFormAdmin";
import ScrollButtons from "../../Nav/ScrollButtons";

export default function Admin({ openModal }) {
  const navigate = useNavigate();
  const { category, year } = useParams();

  let variables = {};
  if (year) {
    variables.year = +year;
    variables.orderBy = "year_DESC";
  } else if (category) {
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
        variables.orderBy = "id_ASC";
    }
  } else {
    variables.orderBy = "id_ASC";
  }

  const {
    loading,
    error,
    data,
    refetch: refetchGallery,
  } = useQuery(QUERY_GALLERY, {
    variables,
  });

  const { data: yearsData, refetch: refetchYears } =
    useQuery(QUERY_GALLERY_YEARS);

  const years = yearsData?.gallery || [];
  const gallery = data?.gallery || [];

  if (loading) return <div className="display">Loading admin view...</div>;
  if (error) return <div className="display">Error loading works.</div>;

  return (
    <>
      <NavButtons
        activeCat={category}
        activeYear={year}
        years={years}
        basePath="/admin/gallery"
        onCategoryClick={(url) => navigate(url)}
        onYearClick={(url) => navigate(url)}
      />
      <NewWorksForm openModal={openModal} galleryCount={gallery.length} />
      <div className="display">
        {gallery.length === 0 ? (
          <div>No works found.</div>
        ) : (
          gallery.map((work) => (
            <WorksFormAdmin
              key={work.id}
              work={work}
              openModal={openModal}
              refetchGallery={() => {
                refetchGallery();
                refetchYears();
              }}
            />
          ))
        )}
      </div>
      <ScrollButtons />
    </>
  );
}
