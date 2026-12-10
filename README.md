# RefreshedKanboard

Jira-style theme for [Kanboard](https://github.com/kanboard/kanboard): collapsible sidebar, colored task card edges, and light/dark appearance.

## Screenshots

### Overview
<img width="1838" height="963" alt="Screenshot From 2026-12-10 03-02-59" src="https://github.com/user-attachments/assets/d159fc0f-5dfe-42f4-8602-387d9f08e0ad" />

### Kanban with coplapsed panel
<img width="1848" height="963" alt="Screenshot From 2026-12-10 03-03-56" src="https://github.com/user-attachments/assets/d988edbe-ed33-43af-85e1-d91f13092ea8" />


## Requirements

- Kanboard **≥ 1.2.20** (see `getCompatibleVersion()` in `Plugin.php`)
- PHP as required by your Kanboard version

## Installation

### Plugin directory

Install RefreshedKanboard from the Kanboard plugin directory. Kanboard refuses that install until the installer is enabled. In `config.php`:

```php
define('PLUGIN_INSTALLER', true);
```

The same switch is the environment variable `PLUGIN_INSTALLER=true`. The `plugins/` directory must be writable by the web server, and PHP needs the `zip` extension.

Then, in Kanboard:

1. Open **Settings → Plugins → Plugin Directory**.
2. Find **RefreshedKanboard** and click **Install**.

Kanboard downloads `RefreshedKanboard-<version>.zip` from this repository and extracts it to `plugins/RefreshedKanboard/`.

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
