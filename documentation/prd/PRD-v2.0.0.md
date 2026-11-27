# Product Requirements Document — Thought Space v2.0.0

## 1. Overview

| Field | Details |
|---|---|
| Project | Thought Space |
| Version | 2.0.0 |
| Release Name | Blog Management |
| Status | Planned |
| Prerequisite | v1.0.0 — Authentication Foundation |

### 1.1 Description

Version 2.0.0 introduces the core purpose of Thought Space: creating and managing blogs.

Authenticated users will be able to create, view, update, publish, unpublish, and delete their own blog posts.

Visitors will be able to browse and read published blogs without creating an account.

This release builds on the authentication system introduced in v1.0.0.

### 1.2 Goals

- Implement complete blog CRUD functionality.
- Allow authenticated users to manage their own blogs.
- Support draft and published blog statuses.
- Provide public blog listing and detail pages.
- Implement pagination.
- Enforce blog ownership and access control.
- Document all blog APIs using OpenAPI.

### 1.3 Out of Scope

The following features are reserved for future releases:

- Rich text editor.
- Cover image uploads.
- Categories and tags.
- Full-text search.
- Comments.
- Likes and bookmarks.
- User following.
- Notifications.
- Analytics.

---

## 2. Prerequisites

The following functionality must already exist from v1.0.0:

- User registration.
- User login and logout.
- JWT authentication.
- HttpOnly authentication cookies.
- Current-user endpoint.
- Authentication middleware.
- Protected routes.
- Redux authentication state.
- TanStack Query setup.
- OpenAPI documentation and generated client.

Refer to `PRD-v1.0.0.md` for the original authentication requirements.

---

## 3. Functional Requirements

### 3.1 Create Blog

Authenticated users must be able to create blog posts.

Required fields:

- Title.
- Content.

Additional fields:

- Excerpt.
- Status.

Requirements:

- Only authenticated users can create blogs.
- Title and content are required.
- Generate a URL-friendly slug from the title.
- Slugs must be unique.
- Associate every blog with its author.
- New blogs should default to `draft`.
- Users can explicitly publish a blog.
- Validate all submitted data.
- Return the created blog after successful creation.

### 3.2 View Blogs

Support public and authenticated blog viewing.

Requirements:

- Visitors can view published blogs.
- Visitors cannot access drafts.
- Authenticated users can view their own drafts.
- Users cannot view another user's private drafts.
- Blog details should be accessible through a slug.
- Blog detail responses should include author information.

### 3.3 Update Blog

Authenticated users must be able to update their own blogs.

Requirements:

- Only the blog owner can update a blog.
- Validate updated fields.
- Allow title, excerpt, content, and status updates.
- Regenerate the slug when the title changes.
- Ensure the regenerated slug remains unique.
- Update the `updatedAt` timestamp.
- Reject unauthorized updates.

### 3.4 Delete Blog

Authenticated users must be able to delete their own blogs.

Requirements:

- Only the blog owner can delete a blog.
- Reject deletion attempts by other users.
- Return an appropriate response after deletion.
- Deleted blogs must no longer appear in public or personal listings.

For this release, use permanent deletion unless a later requirement introduces soft deletion.

### 3.5 Draft Management

Users must be able to save unfinished blog posts.

Requirements:

- New blogs default to draft.
- Drafts are visible only to their authors.
- Drafts must not appear in public listings.
- Authors can update drafts.
- Authors can publish drafts.
- Authors can unpublish previously published blogs.

### 3.6 Publish Management

Users must be able to control the publication status of their blogs.

Supported statuses:

- `draft`
- `published`

Requirements:

- Only the author can change publication status.
- Published blogs are publicly accessible.
- Draft blogs are private.
- Unpublished blogs must disappear from public listings.
- Publication status must be reflected consistently across the frontend and backend.

---

## 4. Blog Listing Requirements

### 4.1 Public Blog Listing

Create a page that displays published blogs.

Requirements:

- Display only published blogs.
- Sort blogs by newest first.
- Support pagination.
- Show title, excerpt, author, and publication date.
- Provide a link to each blog detail page.
- Display an appropriate empty state.

### 4.2 My Blogs

Create a private page where authenticated users can manage their blogs.

Requirements:

- Display only the current user's blogs.
- Include both drafts and published blogs.
- Support pagination.
- Display publication status.
- Provide edit and delete actions.
- Provide a link to create a new blog.
- Provide clear empty and loading states.

### 4.3 Pagination

Implement server-side pagination.

Suggested query parameters:

- `page`
- `limit`

Requirements:

- Validate pagination parameters.
- Apply a sensible default page size.
- Prevent unreasonable page sizes.
- Return total count and pagination information.
- Support pagination for public and personal blog listings.

---

## 5. User Interface Requirements

### 5.1 Pages

| Page | Route | Access |
|---|---|---|
| Public Blog Listing | `/blogs` | Public |
| Blog Detail | `/blogs/:slug` | Public for published blogs |
| Create Blog | `/blogs/create` | Authenticated |
| Edit Blog | `/blogs/:blogId/edit` | Authenticated, owner only |
| My Blogs | `/my-blogs` | Authenticated |
| Dashboard | `/dashboard` | Authenticated |

### 5.2 Blog Listing Page

Include:

- Page heading.
- Blog cards.
- Blog title.
- Blog excerpt.
- Author name.
- Publication date.
- Pagination controls.
- Loading state.
- Empty state.
- Error state.

### 5.3 Blog Detail Page

Include:

- Blog title.
- Author information.
- Publication date.
- Blog content.
- Navigation back to the listing.

The content editor in this version can use a basic textarea or simple text input. A rich text editor is reserved for v3.0.0.

### 5.4 Create Blog Page

Include:

- Title input.
- Excerpt input.
- Content textarea.
- Save as draft action.
- Publish action.
- Validation messages.
- Loading state.
- Success and error notifications.

### 5.5 Edit Blog Page

Include:

- Existing blog information.
- Editable title.
- Editable excerpt.
- Editable content.
- Save changes action.
- Publish/unpublish action.
- Delete action.
- Loading and error states.

### 5.6 My Blogs Page

Include:

- List of the user's blogs.
- Draft and published status indicators.
- Edit action.
- Delete action.
- Create blog action.
- Pagination.
- Empty state.

Use a confirmation dialog before permanently deleting a blog.

---

## 6. Database Requirements

### 6.1 Blog Model

Create a Mongoose Blog model.

Suggested fields:

| Field | Type | Requirements |
|---|---|---|
| title | String | Required |
| slug | String | Required, unique |
| excerpt | String | Optional |
| content | String | Required |
| status | String | `draft` or `published` |
| author | ObjectId | Required, references User |
| publishedAt | Date | Optional |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically generated |

Requirements:

- Use Mongoose timestamps.
- Create a unique index for slug.
- Add an index for author.
- Add an index for status.
- Consider a compound index for public listing queries.
- Validate blog status.
- Ensure every blog belongs to one user.

### 6.2 Data Access Rules

| Operation | Public | Authenticated Owner | Other Authenticated User |
|---|---|---|---|
| View published blog | Yes | Yes | Yes |
| View draft | No | Yes | No |
| Create blog | No | Yes | Yes |
| Update blog | No | Yes | No |
| Delete blog | No | Yes | No |
| View public listing | Yes | Yes | Yes |
| View own blog listing | No | Yes | Yes, own blogs only |

---

## 7. API Requirements

Base path: `/api`

### 7.1 Blog Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/blogs` | Create blog | Authenticated |
| GET | `/blogs` | List published blogs | Public |
| GET | `/blogs/:slug` | Get published blog by slug | Public |
| PATCH | `/blogs/:blogId` | Update blog | Owner only |
| DELETE | `/blogs/:blogId` | Delete blog | Owner only |
| GET | `/blogs/me` | Get current user's blogs | Authenticated |

### 7.2 API Requirements

- Validate request bodies and query parameters.
- Validate MongoDB ObjectIds.
- Enforce ownership on update and delete.
- Enforce published/draft visibility rules.
- Return consistent response structures.
- Support pagination.
- Return appropriate HTTP status codes.
- Avoid exposing internal database details.
- Document all endpoints using OpenAPI.

### 7.3 OpenAPI Documentation

Document:

- Create blog request and response.
- Public blog listing.
- Blog detail.
- Update blog.
- Delete blog.
- Current user's blogs.
- Pagination parameters.
- Blog schemas.
- Authentication requirements.
- Validation and authorization errors.

Regenerate the frontend API client whenever the specification changes.

---

## 8. Frontend State Management

### TanStack Query

Use TanStack Query for all blog-related server state.

Suggested query groups:

- Public blog listing.
- Blog detail.
- Current user's blogs.

Suggested mutations:

- Create blog.
- Update blog.
- Delete blog.

Requirements:

- Invalidate the relevant queries after mutations.
- Keep public and private blog queries separate.
- Handle loading, error, and empty states.
- Avoid storing blog data in Redux.

### Redux Toolkit

Continue using Redux only for authentication-related client state.

Do not move blog server state into Redux.

---

## 9. Validation and Security

- Only authenticated users can create blogs.
- Only blog owners can update or delete their blogs.
- Drafts must never be publicly accessible.
- Validate blog content and title on the backend.
- Prevent duplicate slugs.
- Validate pagination parameters.
- Prevent users from modifying the author field.
- Never trust ownership information supplied by the frontend.
- Enforce authorization using the authenticated user's ID.
- Handle missing or deleted blogs correctly.

---

## 10. Testing Requirements

### Backend

Test:

- Blog creation.
- Missing required fields.
- Slug generation.
- Duplicate slug handling.
- Public listing.
- Published blog detail.
- Draft visibility.
- Owner-only updates.
- Unauthorized updates.
- Owner-only deletion.
- Unauthorized deletion.
- Current user's blog listing.
- Pagination.

### Frontend

Test:

- Public blog listing.
- Blog detail rendering.
- Create blog form.
- Edit blog form.
- Draft and publish actions.
- Delete confirmation.
- My Blogs page.
- Pagination behavior.
- Loading and error states.

---

## 11. Implementation Milestones

### Milestone 1 — Blog Backend Foundation

- [ ] Create Blog module.
- [ ] Create Blog Mongoose model.
- [ ] Define blog types.
- [ ] Define blog validation schemas.
- [ ] Implement slug generation.
- [ ] Implement unique slug handling.

### Milestone 2 — Blog CRUD APIs

- [ ] Implement create blog service.
- [ ] Implement create blog controller and route.
- [ ] Implement public blog listing.
- [ ] Implement blog detail endpoint.
- [ ] Implement update blog.
- [ ] Implement delete blog.
- [ ] Implement current user's blog listing.
- [ ] Implement pagination.
- [ ] Implement ownership checks.
- [ ] Implement draft/published visibility rules.

### Milestone 3 — API Documentation

- [ ] Add blog endpoints to OpenAPI.
- [ ] Document request and response schemas.
- [ ] Document pagination.
- [ ] Document authorization rules.
- [ ] Regenerate frontend API client.
- [ ] Verify generated client methods.

### Milestone 4 — Frontend Blog Foundation

- [ ] Create blogs feature structure.
- [ ] Create blog API layer.
- [ ] Create blog query keys.
- [ ] Create blog query hooks.
- [ ] Create blog mutation hooks.
- [ ] Create reusable blog components.

### Milestone 5 — Blog Pages

- [ ] Implement public blog listing.
- [ ] Implement blog detail page.
- [ ] Implement create blog page.
- [ ] Implement edit blog page.
- [ ] Implement My Blogs page.
- [ ] Implement pagination UI.
- [ ] Implement draft/published indicators.
- [ ] Implement delete confirmation dialog.

### Milestone 6 — Testing and Release

- [ ] Test all blog APIs.
- [ ] Test authorization rules.
- [ ] Test draft visibility.
- [ ] Test blog CRUD frontend.
- [ ] Verify pagination.
- [ ] Fix critical bugs.
- [ ] Update documentation.
- [ ] Create Git tag `v2.0.0`.

---

## 12. Definition of Done

Version 2.0.0 is complete when:

- [ ] Authenticated users can create blogs.
- [ ] Users can view their own blogs.
- [ ] Users can edit their own blogs.
- [ ] Users can delete their own blogs.
- [ ] Users can save drafts.
- [ ] Users can publish and unpublish blogs.
- [ ] Public visitors can browse published blogs.
- [ ] Public visitors can read published blogs.
- [ ] Drafts remain private.
- [ ] Blog ownership is enforced by the backend.
- [ ] Public and personal listings support pagination.
- [ ] Blog APIs are documented using OpenAPI.
- [ ] Frontend API client is updated.
- [ ] Critical tests pass.
- [ ] The application builds successfully for production.

## 13. Release Notes

**Release:** v2.0.0 — Blog Management

This release introduces the core blogging functionality of Thought Space, allowing users to create, manage, and publish their own blog posts.

The next release, v3.0.0, will improve the content creation experience with rich text editing, media uploads, categories, tags, and search.