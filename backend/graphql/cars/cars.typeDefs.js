import gql from "graphql-tag";

const carTypesDef = gql`
  type Car {
    id: ID!
    name: String!
    color: String!
  }

  type Query {
    getAllCars: [Car]
    getAllCarById(id: ID!): Car
  }

  type Mutation {
    createCar(name: String!, color: String!): Car
    updateCar(id: ID!, name: String!, color: String!): Car
    deleteCar(id: ID!): String!
  }
`;

export default carTypesDef;
