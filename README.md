# RefreshedKanboard

Jira-style theme for [Kanboard](https://github.com/kanboard/kanboard): collapsible sidebar, colored task card edges, and light/dark appearance.

## Requirements

- Kanboard **≥ 1.2.20** (see `getCompatibleVersion()` in `Plugin.php`)
- PHP as required by your Kanboard version

## Installation

### Release zip

1. Download `RefreshedKanboard-x.y.z.zip` from [Releases](https://github.com/alejivo/refreshed-kanboard/releases).
2. Unzip into Kanboard’s `plugins/` directory so you have `plugins/RefreshedKanboard/Plugin.php`.
3. In Kanboard: **Settings → Plugins → RefreshedKanboard → Install**.

### Git clone

```bash
cd /path/to/kanboard/plugins
git clone https://github.com/alejivo/refreshed-kanboard.git RefreshedKanboard
```

Then install the plugin from **Settings → Plugins**.

### Docker (this repository)

```bash
make run    # http://127.0.0.1:8080
make down
make logs
make package   # builds RefreshedKanboard-<version>.zip from git HEAD
```

## Theme and sidebar

The sidebar is the work navigation: **Dashboard**, **Projects**, and the current project's views (Overview, Board, List). Profile, users, groups, plugins, and settings stay in the user menu. The brand sits at the top of the sidebar. The collapse control sits in the top bar, in front of the page title. Light and dark are stored in the browser (`localStorage`); the first visit follows `prefers-color-scheme`.

The sidebar word comes from `config.php` (`brand`, default `Kanboard`). Set `logo` to a path inside the plugin, such as `Assets/brand/logo.svg`, to replace the initial mark.

## Other themes

Remove or disable other Kanboard theme plugins that replace the main layout or global CSS. Running several layout themes at once causes conflicting styles.

## Development

- `php -l Plugin.php` — syntax check
- `node --test Test/*.test.js` — theme helper unit tests
- CI runs lint, Node tests, Semgrep, and a Docker smoke test on pull requests

Documentation site: [alejivo.github.io/refreshed-kanboard](https://alejivo.github.io/refreshed-kanboard/) (from `docs/` on `main`).

## Security

Report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

MIT — see [LICENSE](LICENSE).

## Author

Alejandro — [GitHub @alejivo](https://github.com/alejivo)