<script>
(function () {
    try {
        if (localStorage.getItem('mk-sidebar') === 'collapsed') {
            document.documentElement.classList.add('mk-sidebar-collapsed');
        }
    } catch (e) {}
})();
</script>
