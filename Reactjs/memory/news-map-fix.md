---
name: news-map-fix
description: Fixed "Cannot read properties of undefined (reading 'map')" error in News component
metadata:
  type: project
---

## Problem

The News component at `d:\fullstkcourse\Reactjs\project\app\src\components\News.jsx:182` threw `TypeError: Cannot read properties of undefined (reading 'map')` when `this.state.articles` was `undefined`.

### Root Cause

In `componentDidMount`, the state is updated with `this.setState({ articles: parsedData.articles })`. If the NewsAPI response doesn't include an `articles` property (or the fetch fails), `parsedData.articles` is `undefined`, and the state gets set to `undefined`. When `render()` calls `this.state.articles.map()`, it throws because you can't call `.map()` on `undefined`.

### Fix

Changed line 182 from:
```jsx
{this.state.articles.map((element) => { ...
```

To:
```jsx
{(this.state.articles || []).map((element) => { ...
```

This ensures that if `articles` is `undefined` or `null`, it defaults to an empty array instead, preventing the runtime error.

### Affected File

- `d:\fullstkcourse\Reactjs\project\app\src\components\News.jsx` line 182