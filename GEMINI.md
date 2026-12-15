# Revoria

The `revoria` MCP server gives access to the user's Revoria account (social media, posts, media library, analytics,
websites, ads, shop, contacts), limited to the permissions the user granted on the Revoria authorization page.

- On first use, run `/mcp auth revoria`: the Revoria authorization page opens in the browser.
- Always ask the user before publishing, editing or deleting. For an immediate public, destructive or paid action, the
  tool requires `confirm: true`: send it only after the user's explicit approval.
- Dates use ISO 8601 with a time zone.
- To publish or schedule: `post_media` (without a time, the next recommended slot is used). Brands and accounts:
  `get_brand_context`.
- Local file (Revoria 4.13): `create_upload_link`, run the returned `curl -X PUT …` command, then `upload_status` to get
  `{ id, path }` and pass it to `post_media`.
- Images and videos: generate them yourself (using `get_brand_context` for colors, style and logo), then send them
  with `upload_media` or `post_media` (no Revoria credits). Pass `use_revoria_generation: true` to `generate_image`,
  `start_video` or other generation tools only if the user explicitly asks for Revoria or Samira, or if you cannot
  create the file yourself; it uses the user's Revoria AI credits. Without it, only the brand context is returned.
- AI-generated label: pass `ai_generated: true` to `post_media`, `create_post` or `update_post` when the content was
  made with AI, and report the `aiLabel` result for each network.
- Pages: read `page_format`, then `create_page` / `update_page` (draft by default; `publish: true` only if the user asks).
- Blog articles (Revoria 4.13.5 and later): `list_sites`, `list_site_categories` for each site, write the article in HTML
  or Markdown, create and upload the images yourself, then call `post_article` once for 1 to 10 sites (`status` draft by
  default, `publish` after approval, `schedule` with `scheduledAt`). Check the result of each site and retry only failed
  sites. Sending an article costs no Revoria credits.
- The tools you see match the user's rights (plan, team role, enabled features). If a tool is missing or refused, say so
  with the returned reason; never pretend it worked. Platform administration tools (`admin_*`) exist only for the
  Revoria platform administrator.
- Answer in the user's language (Revoria tools reply in French by default).
