(function () {
    'use strict';

    var THEME_KEY = 'mk-theme';
    var SIDEBAR_KEY = 'mk-sidebar';
    var PRIMARY_NAV = [
        { controllers: ['ProjectListController'], paths: ['/projects'], label: 'Projects' }
    ];

    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (window.RefreshedKanboardTheme || {}).resolveTheme
        ? RefreshedKanboardTheme.resolveTheme(localStorage.getItem(THEME_KEY), prefersDark)
        : (localStorage.getItem(THEME_KEY) === 'dark' || localStorage.getItem(THEME_KEY) === 'light'
            ? localStorage.getItem(THEME_KEY)
            : (prefersDark ? 'dark' : 'light'));
    document.documentElement.setAttribute('data-mk-theme', theme);
    try {
        if (localStorage.getItem(SIDEBAR_KEY) === 'collapsed') {
            document.documentElement.classList.add('mk-sidebar-collapsed');
        }
    } catch (e) {
        /* storage unavailable */
    }

    var helpers = window.RefreshedKanboardTheme || {};

    function resolveTheme(stored) {
        if (helpers.resolveTheme) {
            return helpers.resolveTheme(stored, prefersDark);
        }
        if (stored === 'light' || stored === 'dark') {
            return stored;
        }
        return prefersDark ? 'dark' : 'light';
    }

    function nextTheme(current) {
        if (helpers.nextTheme) {
            return helpers.nextTheme(current);
        }
        return current === 'dark' ? 'light' : 'dark';
    }

    function resolveSidebarMode(stored) {
        if (helpers.resolveSidebarMode) {
            return helpers.resolveSidebarMode(stored);
        }
        return stored === 'collapsed' ? 'collapsed' : 'expanded';
    }

    function toggleSidebarMode(current) {
        if (helpers.toggleSidebarMode) {
            return helpers.toggleSidebarMode(current);
        }
        return current === 'collapsed' ? 'expanded' : 'collapsed';
    }

    function qs(root, selector) {
        return (root || document).querySelector(selector);
    }

    function qsa(root, selector) {
        return Array.prototype.slice.call((root || document).querySelectorAll(selector));
    }

    function isDone(el) {
        return !!(el && el.getAttribute('data-mk-done') === '1');
    }

    function markDone(el) {
        if (el) {
            el.setAttribute('data-mk-done', '1');
        }
    }

    function retire(el) {
        if (el && !el.classList.contains('mk-retired')) {
            el.classList.add('mk-retired');
        }
    }

    function moveChildren(from, to) {
        if (!from || !to) {
            return;
        }
        while (from.firstChild) {
            to.appendChild(from.firstChild);
        }
    }

    function moveNode(node, to) {
        if (node && to) {
            to.appendChild(node);
        }
    }

    function syncBodySidebar(collapsed, mobileOpen) {
        document.documentElement.classList.toggle('mk-sidebar-collapsed', !!collapsed);
        if (!document.body) {
            return;
        }
        document.body.classList.toggle('mk-sidebar-collapsed', !!collapsed);
        document.body.classList.toggle('mk-sidebar-mobile-open', !!mobileOpen);
    }

    function createMkShellState() {
        var mode = resolveSidebarMode(localStorage.getItem(SIDEBAR_KEY));
        var initialTheme = resolveTheme(localStorage.getItem(THEME_KEY));

        return {
            collapsed: mode === 'collapsed',
            isExpanded: mode !== 'collapsed',
            theme: initialTheme,
            mobileOpen: false,
            sidebarClass: mode === 'collapsed' ? 'is-collapsed' : '',
            collapseLabel: mode === 'collapsed' ? 'Expand' : 'Collapse',
            themeLabel: initialTheme === 'dark' ? 'Light mode' : 'Dark mode',
            expandedLabel: mode === 'collapsed' ? 'false' : 'true',
            isLight: initialTheme === 'light',
            isDark: initialTheme === 'dark',
            themeIcon: initialTheme === 'dark' ? 'fa-sun-o' : 'fa-moon-o',

            init: function () {
                this.refreshDerived();
                syncBodySidebar(this.collapsed, this.mobileOpen);
            },

            refreshDerived: function () {
                this.isExpanded = !this.collapsed;
                this.sidebarClass = this.collapsed ? 'is-collapsed' : '';
                this.collapseLabel = this.collapsed ? 'Expand' : 'Collapse';
                this.themeLabel = this.theme === 'dark' ? 'Light mode' : 'Dark mode';
                this.expandedLabel = this.collapsed ? 'false' : 'true';
                this.isLight = this.theme === 'light';
                this.isDark = this.theme === 'dark';
                this.themeIcon = this.theme === 'dark' ? 'fa-sun-o' : 'fa-moon-o';
            },

            toggleSidebar: function () {
                this.collapsed = toggleSidebarMode(this.collapsed ? 'collapsed' : 'expanded') === 'collapsed';
                localStorage.setItem(SIDEBAR_KEY, this.collapsed ? 'collapsed' : 'expanded');
                this.refreshDerived();
                syncBodySidebar(this.collapsed, this.mobileOpen);
            },

            toggleTheme: function () {
                this.theme = nextTheme(this.theme);
                localStorage.setItem(THEME_KEY, this.theme);
                document.documentElement.setAttribute('data-mk-theme', this.theme);
                this.refreshDerived();
            },

            openMobile: function () {
                this.mobileOpen = true;
                this.refreshDerived();
                syncBodySidebar(this.collapsed, this.mobileOpen);
            },

            closeMobile: function () {
                this.mobileOpen = false;
                this.refreshDerived();
                syncBodySidebar(this.collapsed, this.mobileOpen);
            }
        };
    }

    document.addEventListener('alpine:init', function () {
        if (window.Alpine && typeof Alpine.data === 'function') {
            Alpine.data('mkShell', createMkShellState);
        }
    });

    function slot(name) {
        return qs(document, '[data-mk-slot="' + name + '"]');
    }

    function hrefIsActive(href) {
        if (!href || href === '#') {
            return false;
        }

        var current = window.location.pathname + window.location.search;
        var link;

        try {
            link = new URL(href, window.location.origin);
        } catch (e) {
            return current.indexOf(href) !== -1;
        }

        return link.pathname === window.location.pathname && link.search === window.location.search;
    }

    function primaryNavItem(href) {
        if (!href || href === '#') {
            return null;
        }

        var path = '';
        try {
            path = new URL(href, window.location.origin).pathname;
        } catch (e) {
            path = '';
        }

        for (var i = 0; i < PRIMARY_NAV.length; i++) {
            var item = PRIMARY_NAV[i];
            for (var c = 0; c < item.controllers.length; c++) {
                if (href.indexOf(item.controllers[c]) !== -1) {
                    return item;
                }
            }
            for (var p = 0; p < item.paths.length; p++) {
                if (path === item.paths[p] || path.indexOf(item.paths[p] + '/') === 0) {
                    return item;
                }
            }
        }

        return null;
    }

    function setLinkLabel(anchor, label) {
        var text = null;
        for (var i = 0; i < anchor.childNodes.length; i++) {
            if (anchor.childNodes[i].nodeType === 3 && anchor.childNodes[i].nodeValue.trim()) {
                text = anchor.childNodes[i];
                break;
            }
        }
        if (text) {
            text.nodeValue = ' ' + label;
        } else {
            anchor.appendChild(document.createTextNode(' ' + label));
        }
    }

    function findAppHeader() {
        var candidates = qsa(document, 'header');
        for (var i = 0; i < candidates.length; i++) {
            var header = candidates[i];
            if (isDone(header) || header.classList.contains('mk-retired') || header.closest('.mk-topbar')) {
                continue;
            }
            return header;
        }
        return null;
    }

    function placeBoardSelector(topbar) {
        if (!topbar) {
            return;
        }

        var box = qs(document, '.board-selector-container');
        if (!box || box.closest('.mk-topbar')) {
            return;
        }

        if (!qs(box, 'input, select, a, button')) {
            retire(box);
            return;
        }

        var holder = qs(topbar, '.mk-topbar__switcher');
        if (!holder) {
            holder = document.createElement('div');
            holder.className = 'mk-topbar__switcher';
            var title = qs(topbar, '.mk-topbar__title');
            if (title && title.nextSibling) {
                topbar.insertBefore(holder, title.nextSibling);
            } else {
                topbar.appendChild(holder);
            }
        }

        moveNode(box, holder);
    }

    function swapHeader() {
        var topbar = qs(document, '.mk-topbar');
        var header = findAppHeader();

        if (!topbar && header) {
            topbar = document.createElement('div');
            topbar.className = 'mk-topbar';
            topbar.innerHTML =
                '<div class="mk-topbar__title"></div>' +
                '<div class="mk-topbar__filter"></div>' +
                '<div class="mk-topbar__actions"></div>';

            var titleSlot = qs(topbar, '.mk-topbar__title');
            var filterSlot = qs(topbar, '.mk-topbar__filter');
            var actionsSlot = qs(topbar, '.mk-topbar__actions');
            var titleContainer = qs(header, '.title-container');
            var menusContainer = qs(header, '.menus-container');
            var headerFilter = qs(header, '.filter-box-component') || qs(header, '.filter-box');

            if (titleContainer) {
                moveChildren(titleContainer, titleSlot);
            }

            if (headerFilter) {
                moveNode(headerFilter, filterSlot);
            }

            if (menusContainer) {
                moveChildren(menusContainer, actionsSlot);
            }

            header.parentNode.insertBefore(topbar, header);
            retire(header);
            markDone(header);
            markDone(topbar);
        }

        placeBoardSelector(topbar);
    }

    function samePath(href) {
        try {
            var path = new URL(href, window.location.origin).pathname.replace(/\/$/, '') || '/';
            var current = window.location.pathname.replace(/\/$/, '') || '/';
            return path === current;
        } catch (e) {
            return false;
        }
    }

    function projectsHref() {
        var anchors = qsa(document, '#mk-sidebar a, .mk-topbar a, header a');
        var i;
        for (i = 0; i < anchors.length; i++) {
            var href = anchors[i].getAttribute('href') || '';
            if (href.indexOf('ProjectListController') !== -1 || /\/projects\/?$/.test(href)) {
                return href;
            }
        }
        return '/projects';
    }

    function projectHref() {
        var titleNode = qs(document, '.mk-topbar .title, header .title');
        var titleLink = titleNode ? qs(titleNode, 'a') : null;
        if (titleLink && titleLink.getAttribute('href')) {
            return titleLink.getAttribute('href');
        }
        var overview = qs(document, '#mk-sidebar a.view-overview');
        if (overview && overview.getAttribute('href')) {
            return overview.getAttribute('href');
        }
        return '';
    }

    function appendCrumb(nav, label, href) {
        if (nav.children.length) {
            var sep = document.createElement('span');
            sep.className = 'mk-topnav__sep';
            sep.setAttribute('aria-hidden', 'true');
            sep.textContent = '/';
            nav.appendChild(sep);
        }
        if (href && !samePath(href)) {
            var link = document.createElement('a');
            link.className = 'mk-topnav__crumb';
            link.href = href;
            link.textContent = label;
            nav.appendChild(link);
            return;
        }
        var current = document.createElement('span');
        current.className = 'mk-topnav__current';
        current.textContent = label;
        nav.appendChild(current);
    }

    function buildTopNav(topbar) {
        if (!topbar) {
            return;
        }

        var titleSlot = qs(topbar, '.mk-topbar__title');
        if (!titleSlot || qs(titleSlot, '.mk-topnav')) {
            return;
        }

        var titleNode = qs(titleSlot, '.title');
        var titleText = titleNode ? titleNode.textContent.replace(/\s+/g, ' ').trim() : '';
        var heading = qs(titleSlot, 'h1');
        if (heading) {
            heading.classList.add('mk-retired');
        }

        var nav = document.createElement('nav');
        nav.className = 'mk-topnav';
        nav.setAttribute('aria-label', 'Navigation');

        if (!samePath(projectsHref())) {
            appendCrumb(nav, 'Projects', projectsHref());
        }
        if (titleText) {
            appendCrumb(nav, titleText, projectHref());
        }

        titleSlot.appendChild(nav);
    }

    function isDashboardProjects(href) {
        if (!href || href.indexOf('ProjectListController') !== -1) {
            return false;
        }
        if (href.indexOf('DashboardController') !== -1 && href.indexOf('action=projects') !== -1) {
            return true;
        }
        try {
            return /\/dashboard\/[^/]+\/projects\/?$/.test(new URL(href, window.location.origin).pathname);
        } catch (e) {
            return false;
        }
    }

    function dashboardIcon(href) {
        if (href.indexOf('action=subtasks') !== -1 || href.indexOf('/subtasks') !== -1) {
            return 'fa-check-square-o';
        }
        if (href.indexOf('action=tasks') !== -1 || href.indexOf('/tasks') !== -1) {
            return 'fa-tasks';
        }
        if (href.indexOf('action=projects') !== -1 || href.indexOf('/projects') !== -1) {
            return 'fa-folder';
        }
        return 'fa-eye';
    }

    var WORKSPACE_KEY = 'mk-workspace-nav';

    function findUserId() {
        var anchors = qsa(document, 'a[href]');
        var i;
        for (i = 0; i < anchors.length; i++) {
            var href = anchors[i].getAttribute('href') || '';
            var match = href.match(/\/user\/show\/(\d+)/) || href.match(/[?&]user_id=(\d+)/) || href.match(/\/dashboard\/(\d+)/);
            if (match) {
                return match[1];
            }
        }
        return '';
    }

    function workspaceFallback(userId) {
        var base = '/dashboard/' + userId;
        return [
            { href: base, label: 'Overview', icon: 'fa-eye' },
            { href: base + '/tasks', label: 'My tasks', icon: 'fa-tasks' },
            { href: base + '/subtasks', label: 'My subtasks', icon: 'fa-check-square-o' }
        ];
    }

    function rememberWorkspace(list) {
        var items = [];
        qsa(list, 'a').forEach(function (anchor) {
            var href = anchor.getAttribute('href') || '';
            if (!href || isDashboardProjects(href)) {
                return;
            }
            items.push({
                href: href,
                label: (anchor.textContent || '').replace(/\s+/g, ' ').trim(),
                icon: dashboardIcon(href)
            });
        });
        if (items.length) {
            try {
                localStorage.setItem(WORKSPACE_KEY, JSON.stringify(items));
            } catch (e) {
                /* ignore quota */
            }
        }
        return items;
    }

    function storedWorkspace() {
        try {
            var parsed = JSON.parse(localStorage.getItem(WORKSPACE_KEY) || '[]');
            if (parsed && parsed.length) {
                return parsed;
            }
        } catch (e) {
            /* ignore bad json */
        }
        var userId = findUserId();
        return userId ? workspaceFallback(userId) : [];
    }

    function linkIsCurrent(href) {
        try {
            var path = new URL(href, window.location.origin).pathname.replace(/\/$/, '') || '/';
            var current = window.location.pathname.replace(/\/$/, '') || '/';
            return current === path;
        } catch (e) {
            return false;
        }
    }

    function renderWorkspace(global, items) {
        var list = document.createElement('ul');
        list.className = 'mk-nav';
        items.forEach(function (item) {
            if (!item || !item.href || isDashboardProjects(item.href)) {
                return;
            }
            var li = document.createElement('li');
            var anchor = document.createElement('a');
            anchor.className = 'mk-nav__link';
            anchor.href = item.href;
            var icon = document.createElement('i');
            icon.className = 'fa ' + (item.icon || dashboardIcon(item.href)) + ' fa-fw';
            icon.setAttribute('aria-hidden', 'true');
            anchor.appendChild(icon);
            anchor.appendChild(document.createTextNode(' ' + (item.label || '')));
            if (linkIsCurrent(item.href)) {
                li.className = 'active';
                anchor.classList.add('is-active');
                anchor.setAttribute('aria-current', 'page');
            }
            li.appendChild(anchor);
            list.appendChild(li);
        });
        if (list.children.length) {
            global.insertBefore(list, global.firstChild);
        }
    }

    function swapDashboardNav() {
        var global = slot('global');
        if (!global || qs(global, 'ul')) {
            return;
        }

        var list = qs(document, '#dashboard .sidebar ul');
        if (list && !list.closest('#mk-sidebar')) {
            list.classList.add('mk-nav');
            qsa(list, 'a').forEach(function (anchor) {
                if (isDashboardProjects(anchor.getAttribute('href') || '')) {
                    if (anchor.parentNode && anchor.parentNode.parentNode) {
                        anchor.parentNode.parentNode.removeChild(anchor.parentNode);
                    }
                    return;
                }
                anchor.classList.add('mk-nav__link');
                if (linkIsCurrent(anchor.getAttribute('href') || '')) {
                    anchor.classList.add('is-active');
                    anchor.setAttribute('aria-current', 'page');
                }
                if (qs(anchor, '.fa')) {
                    return;
                }
                var icon = document.createElement('i');
                icon.className = 'fa ' + dashboardIcon(anchor.getAttribute('href') || '') + ' fa-fw';
                icon.setAttribute('aria-hidden', 'true');
                anchor.insertBefore(icon, anchor.firstChild);
            });
            rememberWorkspace(list);
            global.insertBefore(list, global.firstChild);

            var sidebar = qs(document, '#dashboard .sidebar');
            if (sidebar && !sidebar.classList.contains('mk-retired')) {
                retire(sidebar);
                markDone(sidebar);
            }
            return;
        }

        renderWorkspace(global, storedWorkspace());
    }

    function fillGlobalNav() {
        var global = slot('global');
        if (!global || global.getAttribute('data-mk-filled') === '1') {
            return;
        }

        var sources = qsa(document, '.mk-topbar .dropdown ul a, header .dropdown ul a, .mk-retired header .dropdown ul a');
        var seen = {};

        sources.forEach(function (anchor) {
            var href = anchor.getAttribute('href') || '';
            var item = primaryNavItem(href);
            if (!item || seen[item.label]) {
                return;
            }
            seen[item.label] = true;

            var clone = anchor.cloneNode(true);
            clone.classList.add('mk-nav__link');
            setLinkLabel(clone, item.label);
            if (hrefIsActive(href)) {
                clone.classList.add('is-active');
                clone.setAttribute('aria-current', 'page');
            }
            global.appendChild(clone);
        });

        if (global.childNodes.length) {
            global.setAttribute('data-mk-filled', '1');
        }
    }

    function swapProjectViews() {
        var target = slot('project-views');
        if (!target || qs(target, 'ul.views')) {
            return;
        }

        var views = qs(document, '.project-header ul.views');
        if (!views) {
            views = qs(document, 'ul.views');
        }
        if (!views || views.closest('#mk-sidebar') || views.closest('.mk-sidebar__project')) {
            return;
        }

        moveNode(views, target);
        markDone(views);
        var section = qs(target, '.mk-sidebar__section');
        if (section) {
            section.hidden = false;
        }
    }

    function swapProjectHeader() {
        var projectHeader = qs(document, '.project-header');
        if (!projectHeader || isDone(projectHeader) || projectHeader.classList.contains('mk-retired')) {
            return;
        }

        var toolbar = document.createElement('div');
        toolbar.className = 'mk-toolbar';

        var dropdown = qs(projectHeader, '.dropdown-component');
        var filter = qs(projectHeader, '.filter-box-component') || qs(projectHeader, '.filter-box');

        if (dropdown) {
            moveNode(dropdown, toolbar);
        }

        if (filter) {
            moveNode(filter, toolbar);
        }

        qsa(projectHeader, ':scope > *').forEach(function (child) {
            if (child === dropdown || child === filter) {
                return;
            }
            if (child.tagName === 'UL' && child.classList.contains('views')) {
                return;
            }
            moveNode(child, toolbar);
        });

        projectHeader.parentNode.insertBefore(toolbar, projectHeader);
        retire(projectHeader);
        markDone(projectHeader);
        markDone(toolbar);
    }

    function swapPageHeader() {
        qsa(document, '.page-header').forEach(function (pageHeader) {
            if (isDone(pageHeader) || pageHeader.classList.contains('mk-retired')) {
                return;
            }

            var heading = qs(pageHeader, ':scope > h1, :scope > h2');
            var headingLink = heading ? qs(heading, 'a') : null;
            if (heading && headingLink && isDashboardProjects(headingLink.getAttribute('href') || '')) {
                heading.parentNode.removeChild(heading);
            } else if (heading) {
                var title = document.createElement('div');
                title.className = 'mk-page-title';
                title.appendChild(heading);
                pageHeader.parentNode.insertBefore(title, pageHeader);
                markDone(title);
            }

            if (pageHeader.children.length) {
                var actions = document.createElement('div');
                actions.className = 'mk-page-actions';
                moveChildren(pageHeader, actions);
                pageHeader.parentNode.insertBefore(actions, pageHeader);
                markDone(actions);
            }

            retire(pageHeader);
            markDone(pageHeader);
        });
    }

    function swapSidebars() {
        qsa(document, '.sidebar-container .sidebar').forEach(function (sidebar) {
            if (sidebar.id === 'mk-sidebar' || isDone(sidebar) || sidebar.classList.contains('mk-panel') || sidebar.closest('#dashboard')) {
                return;
            }

            var panel = document.createElement('aside');
            panel.className = 'mk-panel';
            moveChildren(sidebar, panel);
            sidebar.parentNode.insertBefore(panel, sidebar);
            retire(sidebar);
            markDone(sidebar);
            markDone(panel);
        });
    }

    function swapLogin() {
        var formLogin = qs(document, '.form-login');
        if (!formLogin || isDone(formLogin) || formLogin.closest('.mk-login')) {
            return;
        }

        var wrapper = document.createElement('div');
        wrapper.className = 'mk-login';
        wrapper.innerHTML =
            '<div class="mk-login__card">' +
            '<h1 class="mk-login__title">Kanboard</h1>' +
            '<p class="mk-login__subtitle">Sign in to continue</p>' +
            '<div class="mk-login__form"></div>' +
            '</div>';
        var formSlot = qs(wrapper, '.mk-login__form');
        formLogin.parentNode.insertBefore(wrapper, formLogin);
        moveNode(formLogin, formSlot);
        markDone(formLogin);
        markDone(wrapper);
    }

    function swapTaskCard(task) {
        if (!task || task.getAttribute('data-mk-done') === '1') {
            return;
        }

        if (qs(task, ':scope > .mk-card')) {
            markDone(task);
            return;
        }

        var expanded = qs(task, '.task-board-expanded');
        var collapsed = qs(task, '.task-board-collapsed');
        var inner = expanded || collapsed;
        if (!inner) {
            return;
        }

        var card = document.createElement('div');
        card.className = 'mk-card';
        task.insertBefore(card, inner);

        var selectors = [
            '.dropdown',
            'a.js-modal-large',
            'a.js-modal-medium',
            'a.dropdown-menu',
            '.task-board-header'
        ];
        selectors.forEach(function (selector) {
            qsa(inner, selector).forEach(function (node) {
                if (!card.contains(node)) {
                    card.appendChild(node);
                }
            });
        });

        var title = qs(inner, '.task-board-title');
        if (title && !card.contains(title)) {
            card.appendChild(title);
        }

        var assignee = qs(inner, '.task-board-assignee');
        if (assignee && !card.contains(assignee)) {
            card.appendChild(assignee);
        }

        qsa(inner, '.task-board-avatars .avatar, .task-board-avatars img.avatar, .avatar.avatar-32').forEach(function (node) {
            if (!card.contains(node)) {
                card.appendChild(node);
            }
        });

        qsa(inner, '.task-board-footer, .task-board-icons, .task-board-category-container, .task-tags').forEach(function (node) {
            if (!card.contains(node)) {
                card.appendChild(node);
            }
        });

        qsa(inner, ':scope > *').forEach(function (child) {
            if (!child.classList.contains('mk-retired')) {
                retire(child);
            }
        });

        retire(inner);
        markDone(task);
    }

    function swapTaskCards() {
        qsa(document, '.task-board').forEach(swapTaskCard);
    }

    function swapModals() {
        qsa(document, '.modal-box, #modal-box').forEach(function (box) {
            if (!box.classList.contains('mk-modal')) {
                box.classList.add('mk-modal');
                markDone(box);
            }
        });
    }

    function applyAllSwaps() {
        swapHeader();
        swapDashboardNav();
        fillGlobalNav();
        swapProjectViews();
        swapProjectHeader();
        swapPageHeader();
        swapSidebars();
        swapLogin();
        swapTaskCards();
        swapModals();
        buildTopNav(qs(document, '.mk-topbar'));

        var collapsed = resolveSidebarMode(localStorage.getItem(SIDEBAR_KEY)) === 'collapsed';
        syncBodySidebar(collapsed, document.body.classList.contains('mk-sidebar-mobile-open'));
    }

    var observerTimer = null;

    function scheduleSwaps() {
        if (observerTimer) {
            clearTimeout(observerTimer);
        }
        observerTimer = setTimeout(function () {
            observerTimer = null;
            applyAllSwaps();
        }, 50);
    }

    function startObserver() {
        if (!window.MutationObserver || !document.body) {
            return;
        }
        new MutationObserver(scheduleSwaps).observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    function onReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            fn();
        }
    }

    onReady(function () {
        document.body.classList.add('mk-app');
        applyAllSwaps();
        startObserver();
    });
})();