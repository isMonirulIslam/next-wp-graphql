// GraphQL-based WordPress API functions
// Replaces the REST API functions in wordpress.ts

import { graphqlClient, handleGraphQLError } from "./graphql-client";
import {
  GET_POSTS,
  GET_POST_BY_SLUG,
  GET_PAGES,
  GET_PAGE_BY_SLUG,
  GET_CATEGORIES,
  GET_TAGS,
  GET_AUTHORS,
  GET_POSTS_BY_CATEGORY,
  GET_POSTS_BY_TAG,
  GET_POSTS_BY_AUTHOR,
  SEARCH_POSTS,
  GET_ALL_POST_SLUGS,
  GET_ALL_PAGE_SLUGS,
} from "./graphql-queries";

// Types for GraphQL responses
export interface GraphQLPost {
  id: string;
  title: string;
  slug: string;
  uri: string;
  content: string;
  excerpt: string;
  date: string;
  modified: string;
  status: string;
  featuredImage?: {
    node?: {
      id: string;
      sourceUrl: string;
      altText?: string;
      mediaDetails?: {
        width: number;
        height: number;
      };
    };
  };
  author: {
    node: {
      id: string;
      name: string;
      slug: string;
      avatar?: {
        url: string;
      };
    };
  };
  categories: {
    nodes: Array<{
      id: string;
      name: string;
      slug: string;
    }>;
  };
  tags: {
    nodes: Array<{
      id: string;
      name: string;
      slug: string;
    }>;
  };
}

export interface GraphQLPage {
  id: string;
  title: string;
  slug: string;
  uri: string;
  content: string;
  excerpt: string;
  date: string;
  modified: string;
  status: string;
  featuredImage?: {
    node?: {
      id: string;
      sourceUrl: string;
      altText?: string;
      mediaDetails?: {
        width: number;
        height: number;
      };
    };
  };
  author: {
    node: {
      id: string;
      name: string;
      slug: string;
      avatar?: {
        url: string;
      };
    };
  };
}

export interface GraphQLCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  count: number;
}

export interface GraphQLTag {
  id: string;
  name: string;
  slug: string;
  description: string;
  count: number;
}

export interface GraphQLAuthor {
  id: string;
  name: string;
  slug: string;
  description: string;
  avatar?: {
    url: string;
  };
}

export interface GraphQLPageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

export interface GraphQLConnection<T> {
  pageInfo: GraphQLPageInfo;
  edges: Array<{
    node: T;
  }>;
}

// Helper function to add cache tags for Next.js
function addCacheTags(tags: string[]) {
  return {
    next: {
      tags,
      revalidate: 3600, // 1 hour cache
    },
  };
}

// Posts functions
export async function getPosts(
  first: number = 10,
  after?: string,
  where?: any
): Promise<GraphQLConnection<GraphQLPost>> {
  try {
    const data = await graphqlClient.request<{
      posts: GraphQLConnection<GraphQLPost>;
    }>(GET_POSTS, {
      first,
      after,
      where,
    });

    return data.posts;
  } catch (error) {
    handleGraphQLError(error, "getPosts");
  }
}

export async function getPostBySlug(slug: string): Promise<GraphQLPost> {
  try {
    const data = await graphqlClient.request<{ post: GraphQLPost }>(
      GET_POST_BY_SLUG,
      { slug }
    );
    return data.post;
  } catch (error) {
    handleGraphQLError(error, "getPostBySlug");
  }
}

// Pages functions
export async function getPages(
  first: number = 10,
  after?: string,
  where?: any
): Promise<GraphQLConnection<GraphQLPage>> {
  try {
    const data = await graphqlClient.request<{
      pages: GraphQLConnection<GraphQLPage>;
    }>(GET_PAGES, {
      first,
      after,
      where,
    });

    return data.pages;
  } catch (error) {
    handleGraphQLError(error, "getPages");
  }
}

export async function getPageBySlug(slug: string): Promise<GraphQLPage> {
  try {
    const data = await graphqlClient.request<{ page: GraphQLPage }>(
      GET_PAGE_BY_SLUG,
      { slug }
    );
    return data.page;
  } catch (error) {
    handleGraphQLError(error, "getPageBySlug");
  }
}

// Categories functions
export async function getCategories(): Promise<GraphQLCategory[]> {
  try {
    const data = await graphqlClient.request<{
      categories: { nodes: GraphQLCategory[] };
    }>(GET_CATEGORIES);
    return data.categories.nodes;
  } catch (error) {
    handleGraphQLError(error, "getCategories");
  }
}

// Tags functions
export async function getTags(): Promise<GraphQLTag[]> {
  try {
    const data = await graphqlClient.request<{ tags: { nodes: GraphQLTag[] } }>(
      GET_TAGS
    );
    return data.tags.nodes;
  } catch (error) {
    handleGraphQLError(error, "getTags");
  }
}

// Authors functions
export async function getAuthors(): Promise<GraphQLAuthor[]> {
  try {
    const data = await graphqlClient.request<{
      users: { nodes: GraphQLAuthor[] };
    }>(GET_AUTHORS);
    return data.users.nodes;
  } catch (error) {
    handleGraphQLError(error, "getAuthors");
  }
}

// Filtered posts functions
export async function getPostsByCategory(
  categoryId: string,
  first: number = 10,
  after?: string
): Promise<GraphQLConnection<GraphQLPost>> {
  try {
    const data = await graphqlClient.request<{
      posts: GraphQLConnection<GraphQLPost>;
    }>(GET_POSTS_BY_CATEGORY, {
      categoryId,
      first,
      after,
    });

    return data.posts;
  } catch (error) {
    handleGraphQLError(error, "getPostsByCategory");
  }
}

export async function getPostsByTag(
  tagId: string,
  first: number = 10,
  after?: string
): Promise<GraphQLConnection<GraphQLPost>> {
  try {
    const data = await graphqlClient.request<{
      posts: GraphQLConnection<GraphQLPost>;
    }>(GET_POSTS_BY_TAG, {
      tagId,
      first,
      after,
    });

    return data.posts;
  } catch (error) {
    handleGraphQLError(error, "getPostsByTag");
  }
}

export async function getPostsByAuthor(
  authorId: string,
  first: number = 10,
  after?: string
): Promise<GraphQLConnection<GraphQLPost>> {
  try {
    const data = await graphqlClient.request<{
      posts: GraphQLConnection<GraphQLPost>;
    }>(GET_POSTS_BY_AUTHOR, {
      authorId,
      first,
      after,
    });

    return data.posts;
  } catch (error) {
    handleGraphQLError(error, "getPostsByAuthor");
  }
}

// Search function
export async function searchPosts(
  search: string,
  first: number = 10,
  after?: string
): Promise<GraphQLConnection<GraphQLPost>> {
  try {
    const data = await graphqlClient.request<{
      posts: GraphQLConnection<GraphQLPost>;
    }>(SEARCH_POSTS, {
      search,
      first,
      after,
    });

    return data.posts;
  } catch (error) {
    handleGraphQLError(error, "searchPosts");
  }
}

// Static generation functions
export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  try {
    const data = await graphqlClient.request<{
      posts: { nodes: { slug: string }[] };
    }>(GET_ALL_POST_SLUGS);
    return data.posts.nodes.map((post) => ({ slug: post.slug }));
  } catch (error) {
    handleGraphQLError(error, "getAllPostSlugs");
  }
}

export async function getAllPageSlugs(): Promise<{ slug: string }[]> {
  try {
    const data = await graphqlClient.request<{
      pages: { nodes: { slug: string }[] };
    }>(GET_ALL_PAGE_SLUGS);
    return data.pages.nodes.map((page) => ({ slug: page.slug }));
  } catch (error) {
    handleGraphQLError(error, "getAllPageSlugs");
  }
}

// Advanced filtering function that combines multiple filters
export async function getPostsWithFilters(filters: {
  search?: string;
  categoryId?: string;
  tagId?: string;
  authorId?: string;
  first?: number;
  after?: string;
}): Promise<GraphQLConnection<GraphQLPost>> {
  const { search, categoryId, tagId, authorId, first = 10, after } = filters;

  // Build where clause based on filters
  const where: any = {};

  if (search) where.search = search;
  if (categoryId) where.categoryId = categoryId;
  if (tagId) where.tagId = tagId;
  if (authorId) where.author = authorId;

  try {
    const data = await graphqlClient.request<{
      posts: GraphQLConnection<GraphQLPost>;
    }>(GET_POSTS, {
      first,
      after,
      where,
    });

    return data.posts;
  } catch (error) {
    handleGraphQLError(error, "getPostsWithFilters");
  }
}
