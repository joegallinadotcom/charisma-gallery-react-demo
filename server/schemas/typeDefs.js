const { gql } = require("apollo-server-core");

const typeDefs = gql`
  type User {
    _id: ID
    un: String
    pw: String
  }

  type Auth {
    token: ID!
    user: User
  }

  type GalleryAll {
    id: Int
    updated: String
    posted: String
    display: Boolean
    display_order: Int
    year: String
    title: String
    medium: String
    dimensions: String
    statement: String
    primary_img: String
    detail_imgs: [String]
  }

  type AboutAll {
    type: String
    content: String
  }

  type Query {
    me: User
    about: [AboutAll]
    gallery(id: Int, display: Boolean, year: Int, orderBy: String): [GalleryAll]
  }

  input WorkInput {
    display: Boolean!
    display_order: Int!
    year: String!
    title: String!
    medium: String!
    dimensions: String!
    statement: String!
  }

  type DeleteResponse {
    success: Boolean!
    message: String!
    outcome: [FileOutcome]
  }

  type FileOutcome {
    file: String!
    status: String!
    error: String
  }

  type Mutation {
    register(un: String!, pw: String!): Auth
    login(un: String!, pw: String!): Auth
    saveAbout(type: String!, content: String): AboutAll
    saveNewWork(
      display: Boolean!
      display_order: Int!
      year: String!
      title: String!
      medium: String!
      dimensions: String!
      statement: String!
      primary_img: String!
      detail_imgs: [String]
    ): GalleryAll
    updateWork(id: Int!, input: WorkInput!): GalleryAll
    deleteWork(id: Int!): DeleteResponse!
  }
`;

module.exports = typeDefs;
