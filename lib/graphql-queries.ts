// GraphQL queries for WordPress data
import { gql } from "graphql-request";

// Fragment for post data
export const POST_FRAGMENT = gql`
  fragment PostFragment on Post {
    id
    title
    slug
    uri
    content
    excerpt
    date
    modified
    status
    featuredImage {
      node {
        id
        sourceUrl
        altText
        mediaDetails {
          width
          height
        }
      }
    }
    author {
      node {
        id
        name
        slug
        avatar {
          url
        }
      }
    }
    categories {
      nodes {
        id
        name
        slug
      }
    }
    tags {
      nodes {
        id
        name
        slug
      }
    }
  }
`;

// Fragment for page data
export const PAGE_FRAGMENT = gql`
  fragment PageFragment on Page {
    id
    title
    slug
    uri
    content
    excerpt
    date
    modified
    status
    featuredImage {
      node {
        id
        sourceUrl
        altText
        mediaDetails {
          width
          height
        }
      }
    }
    author {
      node {
        id
        name
        slug
        avatar {
          url
        }
      }
    }
  }
`;

// Fragment for category data
export const CATEGORY_FRAGMENT = gql`
  fragment CategoryFragment on Category {
    id
    name
    slug
    description
    count
  }
`;

// Fragment for tag data
export const TAG_FRAGMENT = gql`
  fragment TagFragment on Tag {
    id
    name
    slug
    description
    count
  }
`;

// Fragment for author data
export const AUTHOR_FRAGMENT = gql`
  fragment AuthorFragment on User {
    id
    name
    slug
    description
    avatar {
      url
    }
  }
`;

// Query to get all posts with pagination
export const GET_POSTS = gql`
  ${POST_FRAGMENT}
  query GetPosts(
    $first: Int = 10
    $after: String
    $where: RootQueryToPostConnectionWhereArgs
  ) {
    posts(first: $first, after: $after, where: $where) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...PostFragment
        }
      }
    }
  }
`;

// Query to get a single post by slug
export const GET_POST_BY_SLUG = gql`
  ${POST_FRAGMENT}
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      ...PostFragment
    }
  }
`;

// Query to get all pages
export const GET_PAGES = gql`
  ${PAGE_FRAGMENT}
  query GetPages(
    $first: Int = 10
    $after: String
    $where: RootQueryToPageConnectionWhereArgs
  ) {
    pages(first: $first, after: $after, where: $where) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...PageFragment
        }
      }
    }
  }
`;

// Query to get a single page by slug
export const GET_PAGE_BY_SLUG = gql`
  ${PAGE_FRAGMENT}
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: SLUG) {
      ...PageFragment
    }
  }
`;

// Query to get all categories
export const GET_CATEGORIES = gql`
  ${CATEGORY_FRAGMENT}
  query GetCategories($first: Int = 100) {
    categories(first: $first) {
      nodes {
        ...CategoryFragment
      }
    }
  }
`;

// Query to get all tags
export const GET_TAGS = gql`
  ${TAG_FRAGMENT}
  query GetTags($first: Int = 100) {
    tags(first: $first) {
      nodes {
        ...TagFragment
      }
    }
  }
`;

// Query to get all authors
export const GET_AUTHORS = gql`
  ${AUTHOR_FRAGMENT}
  query GetAuthors($first: Int = 100) {
    users(first: $first) {
      nodes {
        ...AuthorFragment
      }
    }
  }
`;

// Query to get posts by category
export const GET_POSTS_BY_CATEGORY = gql`
  ${POST_FRAGMENT}
  query GetPostsByCategory($categoryId: ID!, $first: Int = 10, $after: String) {
    posts(first: $first, after: $after, where: { categoryId: $categoryId }) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...PostFragment
        }
      }
    }
  }
`;

// Query to get posts by tag
export const GET_POSTS_BY_TAG = gql`
  ${POST_FRAGMENT}
  query GetPostsByTag($tagId: ID!, $first: Int = 10, $after: String) {
    posts(first: $first, after: $after, where: { tagId: $tagId }) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...PostFragment
        }
      }
    }
  }
`;

// Query to get posts by author
export const GET_POSTS_BY_AUTHOR = gql`
  ${POST_FRAGMENT}
  query GetPostsByAuthor($authorId: ID!, $first: Int = 10, $after: String) {
    posts(first: $first, after: $after, where: { author: $authorId }) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...PostFragment
        }
      }
    }
  }
`;

// Query to search posts
export const SEARCH_POSTS = gql`
  ${POST_FRAGMENT}
  query SearchPosts($search: String!, $first: Int = 10, $after: String) {
    posts(first: $first, after: $after, where: { search: $search }) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...PostFragment
        }
      }
    }
  }
`;

// Query to get all post slugs for static generation
export const GET_ALL_POST_SLUGS = gql`
  query GetAllPostSlugs($first: Int = 100) {
    posts(first: $first) {
      nodes {
        slug
      }
    }
  }
`;

// Query to get all page slugs for static generation
export const GET_ALL_PAGE_SLUGS = gql`
  query GetAllPageSlugs($first: Int = 100) {
    pages(first: $first) {
      nodes {
        slug
      }
    }
  }
`;
