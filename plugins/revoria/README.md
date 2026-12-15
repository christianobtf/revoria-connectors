# Revoria plugin for Claude Code

Official Revoria connector for Claude Code, maintained by Christiano BTF (Revoria). It adds the remote Revoria MCP
server (`https://app.revoria.cloud/mcp`, OAuth 2.1) so Claude Code can publish, schedule and manage your social media
posts, media library and analytics, with the permissions you choose on the Revoria authorization page.

```
/plugin marketplace add christianobtf/revoria-connectors
/plugin install revoria@revoria
```

Then run `/mcp`, select `revoria` and choose Authenticate. Full guide: [docs/claude-code.md](../../docs/claude-code.md).

The plugin also adds:

- the **`revoria`** skill, which tells Claude how to use Revoria well: generate images and videos itself first
  (`upload_media`), AI-generated label (`ai_generated`), pages (`page_format`, `create_page`), blog articles on several
  sites (`post_article`, from Revoria 4.13.5), confirmations and permissions;
- the **`/revoria:article`** command: write a blog article and send it to your Revoria sites as a draft.

Connecteur officiel Revoria pour Claude Code : publiez, programmez et gérez vos réseaux sociaux depuis Claude Code,
avec les droits que vous choisissez. Guide : [docs/claude-code.md](../../docs/claude-code.md).
