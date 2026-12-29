import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { GraphQLError } from 'graphql';

let employees = [
    { id: '1' , name: 'Aisha Khan', department: 'Engineering', salary: 75000 },
    { id: '2', name: 'John Doe', department: 'Marketing', salary: 60000 },
];
let nextId = 3;

const typeDefs = `
  type Employee {
    id: ID!
    name: String!
    department: String!
    salary: Int!
  }

  type Query {
    employees: [Employee!]!  // Fetch all employees
    employee(id: ID!): Employee  // Fetch a single employee by ID
  }

    type Mutation {
    addEmployee(name: String!, department: String!, salary: Int!): Employee!
    updateEmployee(id: ID!, name: String, department: String, salary: Int): Employee
    deleteEmployee(id: ID!): Boolean!
  }
`;

function findIndex(id) {
    const index = employees.findIndex((employee) => employee.id === id);
    if (index === -1) {
        throw new GraphQLError(`No employee found with id: ${id}`);
        }
        return index;
    }

const resolvers = {
    Query: {
        employees: () => employees,
        employee: (_, { id }) => employees.find((employee) => employee.id === id),
    },
    Mutation: {
        addEmployee: (_, args) => {
            const newEmployee = { id: String(nextId++), ...args };
            employees.push(newEmployee);
            return newEmployee;
        },
        updateEmployee: (_, { id, ...args }) => {
            const index = findIndex(id);
            const clean = Object.fromEntries(
                Object.entries(args).filter(([_, value]) => value !== null),
            );
            employees[index] = { ...employees[index], ...clean };
            return employees[index];
        },
        deleteEmployee: (_, { id }) => {
            const index = findIndex(id);
            employees.splice(index, 1);
            return true;
        },
    },
};

const server = new ApolloServer({ typeDefs, resolvers });
const url = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`Server ready at ${url}`);