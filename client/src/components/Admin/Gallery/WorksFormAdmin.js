import React, { useState } from "react";
import { Link } from "react-router-dom";
// import { useMutation } from "@apollo/client";
// import {
//   MUTATION_UPDATE_WORK,
//   MUTATION_DELETE_WORK,
// } from "../../../utils/mutations";

export default function WorksFormAdmin({ work, openModal, refetchGallery }) {
  const [formState, setFormState] = useState({
    id: work.id,
    year: work.year,
    display: !!work.display,
    display_order: work.display_order,
    title: work.title,
    medium: work.medium,
    dimensions: work.dimensions,
    statement: work.statement,
  });

  const postedDate = new Date(Number(work.posted)).toLocaleDateString("en-US");
  const postedTime = new Date(Number(work.posted)).toLocaleTimeString("en-US");
  const updatedDate = new Date(Number(work.updated)).toLocaleDateString(
    "en-US"
  );
  const updatedTime = new Date(Number(work.updated)).toLocaleTimeString(
    "en-US"
  );

  // const [updateWork] = useMutation(MUTATION_UPDATE_WORK, {
  //   onCompleted() {
  //     openModal({
  //       contentMessage: `Updates to Database ID #${formState.id} successful!`,
  //       contentCancel: "",
  //       contentConfirmation: "OK",
  //     });
  //   },
  //   onError(err) {
  //     openModal({
  //       contentMessage: `Error updating work: ${err.message}`,
  //       contentCancel: "",
  //       contentConfirmation: "OK",
  //     });
  //   },
  // });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({
      ...prev,
      [name]: name === "display" ? value === "true" : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    const fieldsToCompare = [
      "year",
      "display",
      "display_order",
      "title",
      "medium",
      "dimensions",
      "statement",
    ];

    const hasChanges = fieldsToCompare.some(
      (field) => formState[field] !== work[field]
    );

    if (!hasChanges) {
      openModal({
        contentMessage: `No changes have been detected to Database ID #${formState.id}`,
        contentCancel: "",
        contentConfirmation: "OK",
      });
      return;
    }

    const { id, display, ...updates } = formState;

    const input = {
      ...updates,
      display,
      display_order: Number(formState.display_order),
    };

    // updateWork({
    //   variables: {
    //     id,
    //     input,
    //   },
    // });

    await openModal({
      contentMessage: `Work with Database ID # ${formState.id} updated!`,
      contentCancel: "",
      contentConfirmation: "OK",
    });
  };

  // const [deleteWork] = useMutation(MUTATION_DELETE_WORK, {
  //   onCompleted(data) {
  //     const { success, message, outcome } = data.deleteWork;

  //     if (success) {
  //       openModal({
  //         contentMessage: `Work ID #${formState.id} has been deleted.`,
  //         contentCancel: "",
  //         contentConfirmation: "OK",
  //       });
  //     } else {
  //       const errors = outcome
  //         .filter((o) => o.status === "error")
  //         .map((o) => `${o.file}: ${o.error}`)
  //         .join("\n");

  //       openModal({
  //         ontentMessage: `Error deleting work:\n${errors || message}`,
  //         contentCancel: "",
  //         contentConfirmation: "OK",
  //       });
  //     }
  //   },
  //   onError(err) {
  //     openModal({
  //       contentMessage: `Mutation error: ${err.message}`,
  //       contentCancel: "",
  //       contentConfirmation: "OK",
  //     });
  //   },
  // });

  const handleDelete = (event) => {
    event.preventDefault();

    openModal({
      contentMessage: `Are you sure you want to delete Database ID #${formState.id}?`,
      contentCancel: "No",
      contentConfirmation: "Yes",
      onConfirm: async () => {
        try {
          // const { data } = await deleteWork({
          //   variables: {
          //     id: Number(formState.id),
          //   },
          // });

          // if (data.deleteWork.success) {
          //   openModal({
          //     contentMessage: `Work ID #${formState.id} has been deleted.`,
          //     contentCancel: "",
          //     contentConfirmation: "OK",
          //   });

          //   refetchGallery();
          // } else {
          //   const errors = data.deleteWork.outcome
          //     .filter((o) => o.status === "error")
          //     .map((o) => `${o.file}: ${o.error}`)
          //     .join("\n");

          //   openModal({
          //     contentMessage: `Error deleting work:\n${
          //       errors || data.deleteWork.message
          //     }`,
          //     contentCancel: "",
          //     contentConfirmation: "OK",
          //   });
          // }

          await openModal({
            contentMessage: `Work ID # ${formState.id} has been deleted.`,
            contentCancel: "",
            contentConfirmation: "OK",
          });
        } catch (err) {
          openModal({
            contentMessage: `Mutation error: ${err.message}`,
            contentCancel: "",
            contentConfirmation: "OK",
          });
        }
      },
    });
  };

  return (
    <div className="content-admin" data-dbid={formState.id}>
      <form
        className="worksForm-admin"
        data-dbid={formState.id}
        onSubmit={handleSubmit}
        noValidate
        action="#"
      >
        <div className="imgDiv-admin" data-dbid={formState.id}>
          <div className="primaryDiv" data-dbid={formState.id}>
            <img
              className="primaryImg"
              src={`http://joegallina.com/portfolio/charisma-react/gallery/${work.primary_img}`}
              alt=""
            />
          </div>
          <div className="detailDiv" data-dbid={formState.id}>
            {(work.detail_imgs || []).map((img, index) => (
              <img
                key={index}
                className="detailImg"
                data-imgindex={index}
                src={`http://joegallina.com/portfolio/charisma-react/gallery/${img}`}
                style={{ display: "inline" }}
                alt=""
              />
            ))}
          </div>
        </div>

        <div className="spacerDiv"></div>

        <div className="id" data-dbid={formState.id}>
          Database ID: {work.id}
        </div>
        <div className="posted" data-dbid={formState.id}>
          Posted: {postedDate} {postedTime}
        </div>
        <div className="updated" data-dbid={formState.id}>
          Updated: {updatedDate} {updatedTime}
        </div>

        <div className="controls" data-dbid={formState.id}>
          <button className="updateWork" type="submit" data-dbid={formState.id}>
            Save
          </button>
          <button
            className="deleteWork"
            type="button"
            data-dbid={formState.id}
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>

        <div className="yearDiv" data-dbid={formState.id}>
          Year:{" "}
          <input
            className="year"
            size="7"
            maxLength="6"
            minLength="4"
            name="year"
            value={formState.year}
            onChange={handleChange}
            data-dbid={formState.id}
          />
        </div>

        <div className="displayDiv" data-dbid={formState.id}>
          Display:{" "}
          <select
            className="displaySel"
            name="display"
            value={formState.display.toString()}
            onChange={handleChange}
            data-dbid={formState.id}
          >
            <option value="false">Hide</option>
            <option value="true">Show</option>
          </select>
        </div>

        <div className="orderDiv" data-dbid={formState.id}>
          Order:{" "}
          <input
            className="order"
            size="4"
            name="display_order"
            value={formState.display_order}
            onChange={handleChange}
            data-dbid={formState.id}
          />
        </div>

        <div className="titleDiv" data-dbid={formState.id}>
          Title:
          <input
            className="title"
            name="title"
            value={formState.title}
            onChange={handleChange}
            data-dbid={formState.id}
          />
        </div>

        <div className="mediumDiv" data-dbid={formState.id}>
          Medium:
          <input
            className="medium"
            name="medium"
            value={formState.medium}
            onChange={handleChange}
            data-dbid={formState.id}
          />
        </div>

        <div className="dimensionsDiv" data-dbid={formState.id}>
          Dimensions:
          <input
            className="dimensions"
            name="dimensions"
            value={formState.dimensions}
            onChange={handleChange}
            data-dbid={formState.id}
          />
        </div>

        <div className="statementDiv" data-dbid={formState.id}>
          Statement:
          <textarea
            className="statement"
            rows="4"
            name="statement"
            value={formState.statement}
            onChange={handleChange}
            data-dbid={formState.id}
          />
        </div>

        <div className="primary" data-dbid={formState.id}>
          Primary:
          <br />
          <Link
            to={`http://joegallina.com/portfolio/charisma-react/gallery/${work.primary_img}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {`http://joegallina.com/portfolio/charisma-react/gallery/${work.primary_img}`}
          </Link>
        </div>

        <div className="detail" data-dbid={formState.id}>
          Detail (&lt;=5, customizable):
          <br />
          {(work.detail_imgs || []).map((img, index) => (
            <span key={index}>
              <Link
                to={`http://joegallina.com/portfolio/charisma-react/gallery/${img}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {`http://joegallina.com/portfolio/charisma-react/gallery/${img}`}
              </Link>
              <br />
            </span>
          ))}
        </div>
      </form>
    </div>
  );
}
