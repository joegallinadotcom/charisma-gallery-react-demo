import React, { useState, useEffect, useRef } from "react";
// import { useMutation } from "@apollo/client";
// import { MUTATION_SAVE_NEW_WORK } from "../../../utils/mutations";
import "../../../style/admin.css";

export default function NewWorksForm({ openModal, galleryCount }) {
  const [formState, setFormState] = useState({
    year: "",
    displaySel: "true",
    display_order: "",
    title: "",
    medium: "",
    dimensions: "",
    statement: "",
    primary: null,
    detail: null,
  });

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      display_order: galleryCount ? galleryCount + 1 : 1,
    }));
  }, [galleryCount]);

  useEffect(() => {
    const logNav = () => window.addEventListener("beforeunload", logNav);
    return () => window.removeEventListener("beforeunload", logNav);
  }, []);

  const { year, title, medium, dimensions, statement } = formState;
  const [errorMessage, setErrorMessage] = useState("");

  // const [saveNewWork] = useMutation(MUTATION_SAVE_NEW_WORK, {
  //   refetchQueries: ["gallery"],
  // });

  const primaryRef = useRef(null);
  const detailRef = useRef(null);

  function handleChange(event) {
    const { name, value, files } = event.target;

    if (!value.length && name !== "primary" && name !== "detail") {
      setErrorMessage(`The ${name} field is required.`);
    } else {
      setErrorMessage("");
    }

    if (files) {
      setFormState((prev) => ({
        ...prev,
        [name]: files,
      }));
    } else {
      setFormState((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    event.stopPropagation();

    if (errorMessage) {
      await openModal({
        contentMessage: errorMessage,
        contentCancel: "",
        contentConfirmation: "OK",
      });
      return;
    }

    try {
      // const formData = new FormData();

      // if (formState.primary && formState.primary.length > 0) {
      //   formData.append("primary", formState.primary[0]);
      // }
      // if (formState.detail && formState.detail.length > 0) {
      //   Array.from(formState.detail).forEach((file) => {
      //     formData.append("detail", file);
      //   });
      // }

      // const uploadResponse = await fetch("/portfolio/charisma-react/upload", {
      //   method: "POST",
      //   body: formData,
      // });

      // if (!uploadResponse.ok) {
      //   throw new Error(`Upload failed: ${uploadResponse.statusText}`);
      // }

      // const uploadResult = await uploadResponse.json();

      // const primary_img = uploadResult.primary || "";
      // const detail_imgs = uploadResult.detail || [];

      // const display = formState.displaySel === "true";
      // const order = formState.display_order
      //   ? parseInt(formState.display_order)
      //   : 0;

      // const variables = {
      //   year: formState.year,
      //   display,
      //   display_order: order,
      //   title: formState.title,
      //   medium: formState.medium,
      //   dimensions: formState.dimensions,
      //   statement: formState.statement,
      //   primary_img,
      //   detail_imgs,
      // };

      // const { data } = await saveNewWork({ variables });

      await openModal({
        contentMessage: `New Work saved with Database ID # [ID here]`,
        contentCancel: "",
        contentConfirmation: "OK",
      });

      setFormState({
        year: "",
        displaySel: "true",
        display_order: "",
        title: "",
        medium: "",
        dimensions: "",
        statement: "",
        primary: null,
        detail: null,
      });

      if (primaryRef.current) primaryRef.current.value = "";
      if (detailRef.current) detailRef.current.value = "";
    } catch (err) {
      await openModal({
        contentMessage: `Error: ${err.message}`,
        contentCancel: "",
        contentConfirmation: "OK",
      });
    }
  }

  return (
    <section>
      <form
        className="newWorksForm"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        noValidate
        action="#"
      >
        <div className="newWorksFormDiv">
          <div id="yearDivNew">
            <label htmlFor="year">Year: </label>
            <input
              id="year"
              className="year"
              type="text"
              value={year}
              name="year"
              size="7"
              maxLength="6"
              minLength="4"
              onChange={handleChange}
            />
          </div>
          <div id="displayDivNew">
            <label htmlFor="displaySel">Display: </label>
            <select
              id="displaySel"
              className="displaySel"
              value={formState.displaySel}
              name="displaySel"
              onChange={handleChange}
            >
              <option value="true" defaultValue>
                Show
              </option>
              <option value="false">Hide</option>
            </select>
          </div>
          <div id="orderDivNew">
            <label htmlFor="display_order">Order: </label>
            <input
              id="display_order"
              className="order"
              type="text"
              name="display_order"
              value={formState.display_order}
              size="4"
              onChange={handleChange}
            />
          </div>
          <div id="titleDivNew">
            <label htmlFor="title">Title: </label>
            <input
              id="title"
              className="title"
              type="text"
              value={title}
              name="title"
              size="59"
              onChange={handleChange}
            />
          </div>
          <div id="mediumDivNew">
            <label htmlFor="medium">Medium: </label>
            <br />
            <input
              id="medium"
              className="medium"
              type="input"
              value={medium}
              name="medium"
              size="59"
              onChange={handleChange}
            />
          </div>
          <div id="dimensionsDivNew">
            <label htmlFor="dimensions">Dimensions: </label>
            <input
              id="dimensions"
              className="dimensions"
              type="text"
              value={dimensions}
              name="dimensions"
              size="59"
              onChange={handleChange}
            />
          </div>
          <div id="statementDivNew">
            <label htmlFor="statement">Statement: </label>
            <br />
            <textarea
              id="statement"
              className="statement"
              value={statement}
              name="statement"
              rows="4"
              cols="65"
              onChange={handleChange}
            ></textarea>
          </div>
          <div id="imageDivNew">
            <label htmlFor="primary">Primary (single): </label>
            <br />
            <input
              id="primary"
              className="primary"
              name="primary"
              type="file"
              accept="image/*"
              onChange={handleChange}
              ref={primaryRef}
            />
            <br />
            <label htmlFor="detail">Detail (up to 5): </label>
            <br />
            <input
              id="detail"
              className="detail"
              name="detail"
              type="file"
              accept="image/*"
              multiple
              onChange={handleChange}
              ref={detailRef}
            />
          </div>
          <div id="controlsDivNew">
            <button className="saveNewBtn" type="submit">
              Save New and Upload
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
