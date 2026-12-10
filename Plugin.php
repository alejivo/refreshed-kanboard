<?php

namespace Kanboard\Plugin\ModernKanboard;

use Kanboard\Core\Plugin\Base;

class Plugin extends Base
{
    public function initialize()
    {
        $this->hook->on('template:layout:css', array('template' => 'plugins/ModernKanboard/Assets/css/tokens.css'));
        $this->hook->on('template:layout:css', array('template' => 'plugins/ModernKanboard/Assets/css/shell.css'));
        $this->hook->on('template:layout:css', array('template' => 'plugins/ModernKanboard/Assets/css/surfaces.css'));

        // theme + shell must register alpine:init before Alpine CSP auto-starts
        // (cdn build calls queueMicrotask(Alpine.start) at end of its script).
        $this->hook->on('template:layout:js', array('template' => 'plugins/ModernKanboard/Assets/js/theme.js'));
        $this->hook->on('template:layout:js', array('template' => 'plugins/ModernKanboard/Assets/js/shell.js'));
        $this->hook->on('template:layout:js', array('template' => 'plugins/ModernKanboard/Assets/vendor/alpine-csp.min.js'));

        $this->template->hook->attach('template:layout:head', 'modernKanboard:layout/boot');
        $this->template->hook->attach('template:layout:top', 'modernKanboard:layout/shell');
    }

    public function getPluginName()
    {
        return 'ModernKanboard';
    }

    public function getPluginDescription()
    {
        return t('Modern Jira-style theme for Kanboard with a collapsible sidebar, left-edge card colors, and light/dark modes.');
    }

    public function getPluginAuthor()
    {
        return 'Alejandro';
    }

    public function getPluginVersion()
    {
        return '1.0.0';
    }

    public function getPluginHomepage()
    {
        return 'https://github.com/alejivo/refreshed-kanboard';
    }

    public function getCompatibleVersion()
    {
        return '>=1.2.20';
    }
}
