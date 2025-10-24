# GraphQL Migration Guide

This guide will help you migrate from WordPress REST API to GraphQL for your Next.js headless CMS.

## Prerequisites

1. **WordPress Site**: Ensure you have admin access to your WordPress site
2. **Next.js Project**: Your current Next.js project with WordPress integration

## Step 1: WordPress GraphQL Setup

### Install WPGraphQL Plugin

1. Go to your WordPress Admin Dashboard
2. Navigate to **Plugins → Add New**
3. Search for "**WPGraphQL**"\*\*
4. Install and activate the plugin
5. The GraphQL endpoint will be available at: `your-site.com/graphql`

### Optional: Install Additional Plugins

- **WPGraphQL for Advanced Custom Fields** (if using ACF)
- **WPGraphQL CORS** (for CORS configuration if needed)

## Step 2: Environment Variables

Update your `.env.local` file:

```bash
# Existing variables
WORDPRESS_URL="https://your-wordpress-site.com"
WORDPRESS_HOSTNAME="your-wordpress-site.com"
WORDPRESS_WEBHOOK_SECRET="your-secret-key-here"

# New GraphQL endpoint (optional, defaults to WORDPRESS_URL/graphql)
WORDPRESS_GRAPHQL_URL="https://your-wordpress-site.com/graphql"

# Optional: GraphQL authentication token (if using private endpoints)
# WORDPRESS_GRAPHQL_TOKEN="your-graphql-token"
```

## Step 3: Install Dependencies

Run the following command to install GraphQL dependencies:

```bash
npm install graphql graphql-request
```

## Step 4: Update Your Code

### Option A: Gradual Migration (Recommended)

1. **Keep existing REST API functions** in `lib/wordpress.ts`
2. **Add new GraphQL functions** from `lib/wordpress-graphql.ts`
3. **Gradually migrate components** to use GraphQL functions
4. **Test each component** as you migrate

### Option B: Complete Migration

1. **Replace imports** in your components:

   ```typescript
   // Before
   import { getPosts, getPostBySlug } from "@/lib/wordpress";

   // After
   import { getPosts, getPostBySlug } from "@/lib/wordpress-graphql";
   ```

2. **Update component code** to handle GraphQL response structure
3. **Test thoroughly** before deploying

## Step 5: Key Differences

### Response Structure

**REST API Response:**

```typescript
const posts = [
  {
    id: 123,
    title: { rendered: "Post Title" },
    content: { rendered: "Post Content" },
    // ...
  },
];
```

**GraphQL Response:**

```typescript
const posts = {
  pageInfo: { hasNextPage: true, endCursor: "..." },
  edges: [
    {
      node: {
        id: "cG9zdDoxMjM=",
        title: "Post Title",
        content: "Post Content",
        // ...
      },
    },
  ],
};
```

### Pagination

**REST API:**

```typescript
const { data: posts, headers } = await getPostsPaginated(page, perPage);
const { total, totalPages } = headers;
```

**GraphQL:**

```typescript
const posts = await getPosts(first: perPage, after: cursor);
const { pageInfo, edges } = posts;
const hasNextPage = pageInfo.hasNextPage;
```

## Step 6: Component Updates

### Example: Posts Page Migration

**Before (REST API):**

```typescript
export default async function PostsPage({ searchParams }) {
  const { data: posts, headers } = await getPostsPaginated(page, 9, filters);
  const { total, totalPages } = headers;

  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

**After (GraphQL):**

```typescript
export default async function PostsPage({ searchParams }) {
  const posts = await getPostsWithFilters({
    first: 9,
    after: cursor,
    ...filters,
  });

  return (
    <div>
      {posts.edges.map(({ node: post }) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

## Step 7: Testing

1. **Test GraphQL endpoint**: Visit `your-site.com/graphql` in browser
2. **Test queries**: Use GraphQL playground to test queries
3. **Test components**: Ensure all pages load correctly
4. **Test pagination**: Verify pagination works with cursor-based navigation
5. **Test search/filters**: Ensure search and filtering work correctly

## Step 8: Performance Optimization

### Caching

- GraphQL responses are cached using Next.js cache tags
- Configure cache duration in `lib/wordpress-graphql.ts`

### Query Optimization

- Use GraphQL fragments for reusable query parts
- Request only needed fields to reduce payload size
- Implement query batching for multiple requests

## Troubleshooting

### Common Issues:

1. **CORS Errors**: Install WPGraphQL CORS plugin
2. **Authentication**: Configure GraphQL token if using private endpoints
3. **Field Mapping**: Update component props to match GraphQL response structure
4. **Pagination**: Update pagination logic to use cursor-based navigation

### Debug Tools:

1. **GraphQL Playground**: Visit `/graphql` endpoint
2. **Network Tab**: Check GraphQL requests in browser dev tools
3. **Console Logs**: Add logging to GraphQL functions for debugging

## Benefits of GraphQL Migration

1. **Efficient Data Fetching**: Request only needed fields
2. **Single Endpoint**: One endpoint for all data needs
3. **Type Safety**: Better TypeScript integration
4. **Flexible Queries**: Combine multiple data sources in one request
5. **Real-time Updates**: Potential for subscriptions (future enhancement)

## Rollback Plan

If you need to rollback:

1. **Keep REST API functions** in `lib/wordpress.ts`
2. **Revert component imports** to use REST API functions
3. **Remove GraphQL dependencies** if not needed elsewhere
4. **Update environment variables** to remove GraphQL-specific vars

## Support

- **WPGraphQL Documentation**: https://www.wpgraphql.com/docs/
- **GraphQL Request Documentation**: https://github.com/jasonkuhrt/graphql-request
- **Next.js GraphQL Guide**: https://nextjs.org/docs/app/building-your-application/data-fetching
