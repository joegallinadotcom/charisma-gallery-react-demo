import { gql } from "@apollo/client";

export const MUTATION_SAVE_ABOUT = gql`
  mutation SaveAbout($type: String!, $content: String!) {
    saveAbout(type: $type, content: $content) {
      type
      content
    }
  }
`;

export const MUTATION_SAVE_NEW_WORK = gql`
  mutation saveNewWork(
    $display: Boolean!
    $display_order: Int!
    $year: String!
    $title: String!
    $medium: String!
    $dimensions: String!
    $statement: String!
    $primary_img: String!
    $detail_imgs: [String]
  ) {
    saveNewWork(
      display: $display
      display_order: $display_order
      year: $year
      title: $title
      medium: $medium
      dimensions: $dimensions
      statement: $statement
      primary_img: $primary_img
      detail_imgs: $detail_imgs
    ) {
      id
    }
  }
`;

export const MUTATION_UPDATE_WORK = gql`
  mutation updateWork($id: Int!, $input: WorkInput!) {
    updateWork(id: $id, input: $input) {
      updated
      year
      display
      display_order
      title
      medium
      dimensions
      statement
    }
  }
`;

export const MUTATION_DELETE_WORK = gql`
  mutation DeleteWork($id: Int!) {
    deleteWork(id: $id) {
      success
      message
      outcome {
        file
        status
        error
      }
    }
  }
`;
