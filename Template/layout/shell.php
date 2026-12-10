<?php
$mkConfig = array(
    'brand' => 'Kanboard',
    'logo' => '',
);
$mkConfigFile = __DIR__ . '/../../config.php';
if (is_file($mkConfigFile)) {
    $mkLoaded = include $mkConfigFile;
    if (is_array($mkLoaded)) {
        $mkConfig = array_merge($mkConfig, $mkLoaded);
    }
}

$mkBrand = trim((string) $mkConfig['brand']);
if ($mkBrand === '') {
    $mkBrand = 'Kanboard';
}

$mkLogo = str_replace(array('..', '\\'), '', trim((string) $mkConfig['logo']));
$mkLogoUrl = '';
if ($mkLogo !== '' && preg_match('#\A[A-Za-z0-9_./-]+\z#', $mkLogo)) {
    $mkLogoUrl = $this->url->dir() . 'plugins/RefreshedKanboard/' . ltrim($mkLogo, '/');
}

$mkInitial = function_exists('mb_substr')
    ? mb_substr($mkBrand, 0, 1, 'UTF-8')
    : substr($mkBrand, 0, 1);
?>
<div class="mk-shell-root" x-data="mkShell" data-mk-shell>
    <button type="button" class="mk-menu-toggle" @click="openMobile" aria-label="Open menu">
        <i class="fa fa-bars" aria-hidden="true"></i>
    </button>

    <aside id="mk-sidebar" class="mk-sidebar" :class="sidebarClass">
        <div class="mk-sidebar__header">
            <a class="mk-topbar__brand" href="<?= $this->url->href('DashboardController', 'show') ?>">
                <?php if ($mkLogoUrl !== ''): ?>
                    <img class="mk-topbar__logo" src="<?= $this->text->e($mkLogoUrl) ?>" alt="">
                <?php else: ?>
                    <span class="mk-topbar__mark" aria-hidden="true"><?= $this->text->e($mkInitial) ?></span>
                <?php endif ?>
                <span class="mk-topbar__brand-name"><?= $this->text->e($mkBrand) ?></span>
            </a>
            <button type="button" class="mk-sidebar__collapse" @click="toggleSidebar" :aria-expanded="expandedLabel" :aria-label="collapseLabel" title="Collapse sidebar">
                <i class="fa fa-angle-double-left" aria-hidden="true"></i>
                <span class="mk-sidebar__label" x-text="collapseLabel"></span>
            </button>
        </div>
        <div class="mk-sidebar__scroll">
            <nav class="mk-sidebar__global" data-mk-slot="global" aria-label="Workspace"></nav>
            <nav class="mk-sidebar__project" data-mk-slot="project-views" aria-label="Project">
                <p class="mk-sidebar__section" hidden>Project</p>
            </nav>
        </div>
        <div class="mk-sidebar__footer">
            <button type="button" class="mk-sidebar__theme" @click="toggleTheme" :aria-label="themeLabel" title="Toggle theme">
                <i class="fa" :class="themeIcon" aria-hidden="true"></i>
                <span class="mk-sidebar__label" x-text="themeLabel"></span>
            </button>
        </div>
    </aside>

    <div class="mk-backdrop" @click="closeMobile" x-show="mobileOpen" x-cloak></div>
</div>
