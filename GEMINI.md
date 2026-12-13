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
- "Generate an image": generate it yourself if you can (using `get_brand_context`), then upload it; `generate_image`
  uses the user's Revoria AI credits.
- Answer in the user's language (Revoria tools reply in French by default).
