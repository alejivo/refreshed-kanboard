---
title: Home
nav_order: 1
---

# RefreshedKanboard

RefreshedKanboard is a **Kanboard theme plugin**. It restyles the board with a Jira-inspired layout: collapsible sidebar, left-edge card colors, and light/dark modes.

## Requirements

- Kanboard **1.2.20** or higher (tested with 1.2.45)
- PHP version required by your Kanboard install

## Install

### Plugin directory

Install RefreshedKanboard from the Kanboard plugin directory. Kanboard refuses that install until the installer is enabled. In `config.php`:

```php
define('PLUGIN_INSTALLER', true);
```

The same switch is the environment variable `PLUGIN_INSTALLER=true`. The `plugins/` directory must be writable by the web server, and PHP needs the `zip` extension.

Then, in Kanboard:

1. Open **Settings → Plugins → Plugin Directory**.
2. Find **RefreshedKanboard** and click **Install**.

### Release zip

1. Download the latest `RefreshedKanboard-x.y.z.zip` from [GitHub Releases](https://github.com/alejivo/refreshed-kanboard/releases), or clone this repository.
2. Extract or copy the plugin into Kanboard’s plugins directory so the path is:

   `plugins/RefreshedKanboard/`

   The folder must contain `Plugin.php` at its root.

3. In Kanboard, go to **Settings → Plugins**, find **RefreshedKanboard**, and click **Install**.
4. Disable or remove other theme plugins that override the same layout/CSS to avoid conflicts.

### Local development with Docker

From the repository root:

```bash
make run
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080), complete setup if needed, then install the plugin from **Settings → Plugins**.

Stop the stack with `make down`.

## Screenshots

_Screenshots coming soon._

## Links

- [Source on GitHub](https://github.com/alejivo/refreshed-kanboard)
- [MIT License](https://github.com/alejivo/refreshed-kanboard/blob/main/LICENSE)