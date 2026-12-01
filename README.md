# Northpeak shop (Codzee demo)

A small Next.js shop used to demo [Codzee](https://codzee.io): AI code review, security scans and visual review on real pull requests.

The pull requests in this repository are opened by a workflow with deliberately planted bugs, so Codzee can be seen catching them live. **Nothing here is a real shop, and the keys in the code are fake.**

## Opening a demo pull request

Actions → **Open demo pull request** → Run workflow:

- **security-and-visual** opens one security PR and one visual PR (default)
- **security** or **visual** opens one PR of that kind
- **variant** picks an exact scenario (leave empty for a random one)

Codzee reviews each PR as soon as it opens; Vercel builds a preview and Codzee's visual review screenshots it.

Before a demo, run **Reset demo** to close earlier demo PRs and delete their branches.

## Local development

```
npm install
npm run dev   # http://localhost:3200
```
