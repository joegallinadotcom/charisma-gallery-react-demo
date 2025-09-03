import React, { useState, useEffect } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { QUERY_ABOUT } from "../../../utils/queries";
import { MUTATION_SAVE_ABOUT } from "../../../utils/mutations";

export default function AboutAdmin({ openModal }) {
  const { loading, data, refetch } = useQuery(QUERY_ABOUT);
  const [saveAbout] = useMutation(MUTATION_SAVE_ABOUT);

  const about = data?.about[0] || {};
  const [content, setContent] = useState("");

  useEffect(() => {
    if (about.content) setContent(about.content);
  }, [about]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await saveAbout({
        variables: {
          type: "about",
          content,
        },
      });
      await refetch();

      openModal({
        contentMessage: "About page content updated successfully.",
        contentCancel: "",
        contentConfirmation: "OK",
      });
    } catch (err) {
      openModal({
        contentMessage: `Error saving about page content: ${err.message}`,
        contentCancel: "",
        contentConfirmation: "OK",
      });
    }
  };

  return (
    <>
      <div className="flexbox">
        <div className="card">
          <form id="about-form" onSubmit={handleSubmit}>
            <button type="submit">Save</button>
            <br />
            <div id="about-content">
              <textarea
                id="about-text"
                name="about-text"
                rows="10"
                cols="70"
                value={loading ? "Loading..." : content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
