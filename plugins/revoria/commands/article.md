---
description: Write a blog article and send it as a draft to your Revoria sites (Revoria 4.13.5 and later)
argument-hint: <topic> [sites]
---

Write a blog article about: $ARGUMENTS

Use the `revoria` MCP server and follow the `revoria` skill:

1. Call `list_sites`. If the user did not name the target sites, show the list and ask which ones (1 to 10).
2. Call `list_site_categories` for each chosen site and pick the relevant categories.
3. Write the article in the user's language, in HTML, with a title, an excerpt, an SEO title and a meta description.
4. Create a featured image yourself if you can, send it with `upload_media` and use it as `featuredImage`. Do not use
   Revoria generation unless the user asks for it.
5. Call `post_article` once for all chosen sites with `status: "draft"`.
6. Report the result for each site (status, link if any). Offer to publish or schedule; do it only after explicit
   approval.
