// Example: Updated Posts Page using GraphQL
// This shows how to migrate from REST API to GraphQL

import { getPostsWithFilters, getCategories, getTags, getAuthors } from '@/lib/wordpress-graphql';
import { Section, Container, Prose } from '@/components/craft';
import { PostCard } from '@/components/posts/post-card';
import { FilterPosts } from '@/components/posts/filter';
import { SearchInput } from '@/components/posts/search-input';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Blog Posts",
    description: "Browse all our blog posts",
};

export const dynamic = "auto";
export const revalidate = 600;

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{
        author?: string;
        tag?: string;
        category?: string;
        after?: string;
        search?: string;
    }>;
}) {
    const params = await searchParams;
    const { author, tag, category, after, search } = params;

    // Convert string IDs to GraphQL format if needed
    const filters = {
        search,
        categoryId: category,
        tagId: tag,
        authorId: author,
        first: 9,
        after,
    };

    // Fetch data using GraphQL
    const [postsResponse, categories, tags, authors] = await Promise.all([
        getPostsWithFilters(filters),
        getCategories(),
        getTags(),
        getAuthors(),
    ]);

    const { pageInfo, edges } = postsResponse;
    const posts = edges.map(edge => edge.node);

    // Create pagination URL helper for cursor-based navigation
    const createPaginationUrl = (newAfter?: string) => {
        const params = new URLSearchParams();
        if (newAfter) params.set("after", newAfter);
        if (category) params.set("category", category);
        if (author) params.set("author", author);
        if (tag) params.set("tag", tag);
        if (search) params.set("search", search);
        return `/posts${params.toString() ? `?${params.toString()}` : ""}`;
    };

    return (
        <Section>
            <Container>
                <div className="space-y-8">
                    <Prose>
                        <h2>All Posts</h2>
                        <p className="text-muted-foreground">
                            {posts.length} {posts.length === 1 ? "post" : "posts"} found
                            {search && " matching your search"}
                        </p>
                    </Prose>

                    <div className="space-y-4">
                        <SearchInput defaultValue={search} />

                        <FilterPosts
                            authors={authors}
                            tags={tags}
                            categories={categories}
                            selectedAuthor={author}
                            selectedTag={tag}
                            selectedCategory={category}
                        />
                    </div>

                    {posts.length > 0 ? (
                        <div className="grid md:grid-cols-3 gap-4">
                            {posts.map((post) => (
                                <PostCard key={post.id} post={post} />
                            ))}
                        </div>
                    ) : (
                        <div className="h-24 w-full border rounded-lg bg-accent/25 flex items-center justify-center">
                            <p>No posts found</p>
                        </div>
                    )}

                    {/* Cursor-based pagination */}
                    <div className="flex justify-center items-center py-8">
                        <Pagination>
                            <PaginationContent>
                                {pageInfo.hasPreviousPage && (
                                    <PaginationItem>
                                        <PaginationPrevious
                                            href={createPaginationUrl()}
                                        />
                                    </PaginationItem>
                                )}

                                {pageInfo.hasNextPage && (
                                    <PaginationItem>
                                        <PaginationNext
                                            href={createPaginationUrl(pageInfo.endCursor)}
                                        />
                                    </PaginationItem>
                                )}
                            </PaginationContent>
                        </Pagination>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

