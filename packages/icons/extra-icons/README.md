# Extra icons

Icons that are not in the Stratis UI Icons Figma file but are published in
`@konvotech/sutlac-icons` alongside it. Both generators keep them: `npm run generate` (from Figma)
and `npm run generate:extras` (from the committed Stratis icons, no Figma token needed).

- **`<kebab-name>.svg`**: one icon per file, exported as the PascalCase name (`git-merge.svg` →
  `GitMerge`). Draw them like the Stratis set: a `0 0 24 24` viewBox, black 2px strokes with round
  caps and joins on each shape (they become `currentColor`), `fill="black"` for filled shapes.
  Their metadata has `origin: "extra"` and `figmaNodeId: null`.
- **`aliases.json`**: other export names for existing icons, `{ "Alias": "ExistingIcon" }`. Use an
  alias instead of a new drawing when the set already has the icon under another name.

The generators fail if an extra icon or alias has the same name as an icon, so a later Figma
update can't silently replace one. After editing this directory, run:

```sh
npm run generate:extras -w @konvotech/sutlac-icons
```

| Icon             | Origin                                                       |
| ---------------- | ------------------------------------------------------------ |
| `ArrowDown`      | Drawn for golem web in the Stratis style.                    |
| `BarChart`       | Drawn for golem web in the Stratis style.                    |
| `Eye`            | lahmacun's redraw: Stratis `EyeOpen` lost its outline.       |
| `GitMerge`       | Drawn for golem web in the Stratis style.                    |
| `GitPullRequest` | Drawn for golem web in the Stratis style.                    |
| `IssueOpen`      | Drawn for golem web in the Stratis style (a ring and a dot). |
| `Zap`            | Drawn for golem web in the Stratis style (filled lightning). |

| Alias            | Icon                 |
| ---------------- | -------------------- |
| `DotsHorizontal` | `DotHorizontal`      |
| `FilterLines`    | `Filter`             |
| `IssueClosed`    | `CheckContained`     |
| `ListBullet`     | `List`               |
| `PanelLeft`      | `LayoutLeft`         |
| `RefreshCw`      | `ArrowRotateRight01` |
| `SearchMd`       | `Search01`           |
