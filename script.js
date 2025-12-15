window.addEventListener('load', () => {
    const imgs = document.getElementsByTagName('img');
    for (const img of imgs) {
        img.onerror = function () {
            const src = this.src || '';
            const name = src.split('/').pop() || 'no-image';
            const div = document.createElement('div');
            div.className = 'image-placeholder';
            div.textContent = name;
            this.parentNode.replaceChild(div, this);
        };
    }
});