const { gql } = require("@apollo/client");

export const QUERY_ABOUT = gql`
  query about {
    about {
      type
      content
    }
  }
`;

export const QUERY_GALLERY = gql`
  query gallery($id: Int, $display: Boolean, $year: Int, $orderBy: String) {
    gallery(id: $id, display: $display, year: $year, orderBy: $orderBy) {
      id
      updated
      posted
      display
      display_order
      year
      title
      medium
      dimensions
      statement
      primary_img
      detail_imgs
    }
  }
`;

export const QUERY_GALLERY_YEARS = gql`
  query gallery($display: Boolean) {
    gallery(display: $display) {
      year
    }
  }
`;

export const QUERY_DISPLAYED_WORK_IDS = gql`
  query displayedWorks {
    gallery(display: true, orderBy: "id_ASC") {
      id
    }
  }
`;
