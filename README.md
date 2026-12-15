# World Representation Lab

Open `index.html` in a browser. The home page and the four research pages work offline, including question tabs, navigation, member portraits, and publication filters. Links to papers, project repositories, and personal websites require a connection.

## People

Edit the `members` object in `content.mjs`. The `faculty`, `students`, and `advisory` arrays appear in that order. Each accepts any number of profiles. Place portraits in `source/assets/members/`, then add a record to the relevant array.

```js
{
  name: "Member name",
  title: "PhD Student",
  photo: "members/member-name.jpg",
  url: "https://example.org/"
}
```

The profile URL and portrait are optional. Profiles without a portrait display initials. A local JPEG, PNG, or WebP works offline.

For faculty, set `email` to include a person in Contact and `scholar` to link their Google Scholar profile from Publications and Contact. The `url` field controls the name link in Members. Faculty appear in the order listed in `members.faculty`.

## Editing the website

The `papers`, `directions`, and `featuredQuestions` fields in `content.mjs` supply the research content. The home page and vision text are in `build.mjs`. For layout and interaction, edit `source/site.css` and `source/site.js`.

Each direction lists paper IDs in `works`. Set `selected: false` on a paper to keep it on its research page only. You can link a `code` repository or a `project` page alongside the paper.

After editing, open a terminal in this folder and run `node build.mjs`. Reopen or refresh `index.html` to see the result. Browsing the included pages requires only a web browser.

## Logo palette

The fields `--wrl-lilac` and `--wrl-green` in `source/site.css` are sampled from the supplied logo. The header and footer use the original `source/assets/wrl_logo.png`.
