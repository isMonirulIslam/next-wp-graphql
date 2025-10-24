// GraphQL client configuration for WordPress
import { GraphQLClient } from "graphql-request";

const graphqlEndpoint =
  process.env.WORDPRESS_GRAPHQL_URL || `${process.env.WORDPRESS_URL}/graphql`;

if (!process.env.WORDPRESS_URL) {
  throw new Error("WORDPRESS_URL environment variable is not defined");
}

// Create GraphQL client with caching and error handling
export const graphqlClient = new GraphQLClient(graphqlEndpoint, {
  headers: {
    "Content-Type": "application/json",
    "User-Agent": "Next.js WordPress GraphQL Client",
  },
  // Add authentication headers if needed
  // headers: {
  //   'Authorization': `Bearer ${process.env.WORDPRESS_GRAPHQL_TOKEN}`,
  // },
});

// Custom error class for GraphQL errors
export class GraphQLError extends Error {
  constructor(
    message: string,
    public status: number,
    public endpoint: string,
    public errors?: any[]
  ) {
    super(message);
    this.name = "GraphQLError";
  }
}

// Helper function to handle GraphQL errors
export function handleGraphQLError(error: any, endpoint: string): never {
  if (error.response?.errors) {
    throw new GraphQLError(
      `GraphQL errors: ${error.response.errors
        .map((e: any) => e.message)
        .join(", ")}`,
      error.response.status || 400,
      endpoint,
      error.response.errors
    );
  }

  throw new GraphQLError(
    `GraphQL request failed: ${error.message}`,
    error.status || 500,
    endpoint
  );
}
