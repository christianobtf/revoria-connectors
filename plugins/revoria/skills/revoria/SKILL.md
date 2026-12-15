---
name: revoria
description: Use the Revoria MCP server well. Use when the user asks to publish, schedule or prepare social media posts, send images or videos, create pages, write or publish blog articles on their sites, or read analytics in their Revoria account.
---

# Using Revoria

The `revoria` MCP server acts on the user's Revoria account, within the permissions granted on the Revoria
authorization page. On first use, run `/mcp`, select `revoria` and choose Authenticate.

## Rules

- Ask before publishing, editing or deleting. If a tool answers "Confirmation required", call it again with
  `confirm: true` only after the user's explicit approval.
- Dates use ISO 8601 with a time zone.
- Answer in the user's language (Revoria tools reply in French by default).
- The tools you see match the user's rights (plan, team role and scope, enabled features). If a tool is missing or
  refused, give the returned reason (quota, credits, plan, team). Never pretend an action worked.

## Posts and media

- Brands and accounts: `get_brand_context`. Publish or schedule a file: `post_media` (without a time, the next
  recommended slot is used).
- Local file: `upload_media` with base64 content up to 16 MB; for a larger file, `create_upload_link`, run the returned
  `curl -X PUT …` command, then `upload_status` to get `{ id, path }`.
- Images and videos: create them yourself from `get_brand_context` (colors, style, logo, network format), then send them
  with `upload_media` or `post_media`. This uses no Revoria credits. Pass `use_revoria_generation: true` to
  `generate_image`, `start_video` or other generation tools only if the user explicitly asks for Revoria or Samira, or
  if you cannot create the file. That uses the user's Revoria AI credits.
- AI-generated label: pass `ai_generated: true` to `post_media`, `create_post` or `update_post` when the content was
  made with AI, and report the `aiLabel` result for each network.

## Pages

Read `page_format` (blocks, legal mentions, consent, starter models), then `create_page` or `update_page`. Pages are
drafts by default; use `publish: true` only if the user asks. Scripts are refused: fix the reported block.

## Blog articles (Revoria 4.13.5 and later)

1. `list_sites`, then `list_site_categories` for each target site.
2. Write the article yourself in HTML or Markdown. Create the featured image and illustrations yourself and send them
   with `upload_media`, or reuse HTTPS URLs from the media library.
3. Call `post_article` once for 1 to 10 sites: `sites[]` (`siteId`, optional `categoryIds`, `tags`), `title`, one of
   `html` or `markdown`, optional `excerpt`, `slug`, `featuredImage`, `images`, `videos`, `seoTitle`,
   `metaDescription`. `status` is `draft` by default; `publish` only after approval; `schedule` with `scheduledAt`.
4. Check `results[]` site by site (`draft`, `scheduled`, `published`, `pending`, `error`) and retry only the failed
   sites, reusing the article IDs already returned (`articleIds`).

Sending and publishing an article cost no Revoria credits; the plan's article quota applies. To write about a video,
read or transcribe it yourself. Revoria transcription is paid: call `video_transcription_quote`, announce the cost and
get approval before `transcribe_library_video`.

## Never through this connection

Password, login e-mail, two-factor authentication, account deletion, billing, team members and roles. Platform
administration tools (`admin_*`) exist only for the Revoria platform administrator.
