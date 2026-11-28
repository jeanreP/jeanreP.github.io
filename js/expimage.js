// Size each experience screenshot so it is exactly as tall as the text next to it.
// The width follows the image's aspect ratio and is capped at 40% of the row.
(function () {
    function fit() {
        document.querySelectorAll('div.withimage').forEach(function (row) {
            var text = row.querySelector('div.exptext');
            var link = row.querySelector('a.expimage');
            var img = link && link.querySelector('img');
            if (!text || !img || !img.naturalWidth) return;
            if (getComputedStyle(row).display !== 'flex') { link.style.width = ''; return; }
            var ratio = img.naturalWidth / img.naturalHeight;
            // Width changes text wrapping, which changes its height: settle in a few passes.
            for (var i = 0; i < 4; i++) {
                var w = Math.min(text.offsetHeight * ratio, row.clientWidth * 0.4);
                link.style.width = Math.round(w) + 'px';
            }
        });
    }
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);
})();
