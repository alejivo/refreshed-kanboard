<?php

namespace Kanboard\Plugin\RefreshedKanboard;

use Kanboard\Core\Plugin\Base;

class Plugin extends Base
{
    public function initialize()
    {
        $this->hook->on('template:layout:css', array('template' => 'plugins/RefreshedKanboard/Assets/css/tokens.css'));
        $this->hook->on('template:layout:css', array('template' => 'plugins/RefreshedKanboard/Assets/css/shell.css'));
        $this->hook->on('template:layout:css', array('template' => 'plugins/RefreshedKanboard/Assets/css/surfaces.css'));

        // theme + shell must register alpine:init before Alpine CSP auto-starts
        // (cdn build calls queueMicrotask(Alpine.start) at end of its script).
        $this->hook->on('template:layout:js', array('template' => 'plugins/RefreshedKanboard/Assets/js/theme.js'));
        $this->hook->on('template:layout:js', array('template' => 'plugins/RefreshedKanboard/Assets/js/shell.js'));
        $this->hook->on('template:layout:js', array('template' => 'plugins/RefreshedKanboard/Assets/vendor/alpine-csp.min.js'));

        $this->template->hook->attach('template:layout:head', 'refreshedKanboard:layout/boot');
        $this->template->hook->attach('template:layout:top', 'refreshedKanboard:layout/shell');
    }

    public function getPluginName()
    {
        return 'RefreshedKanboard';
    }

    public function getPluginDescription()
    {
        return t('Jira-style theme for Kanboard with a collapsible sidebar, left-edge card colors, and light/dark modes.');
    }

    public function getPluginAuthor()
    {
        return 'Alejandro';
    }

    public function getPluginVersion()
    {
        return '1.0.2';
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
