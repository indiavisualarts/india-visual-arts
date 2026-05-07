class MasonryGallery {
  constructor(container, options = {}) {
    this.container = container;
    this.options = Object.assign({
      columns: 3,
      gap: 20,
      breakpoints: {
        1024: { columns: 2 },
        640: { columns: 1 }
      }
    }, options);

    this.items = [];
    this.currentColumns = this.options.columns;
    this.init();
  }

  init() {
    this.calculateColumns();
    this.render();
    window.addEventListener('resize', () => this.handleResize());
  }

  calculateColumns() {
    const width = window.innerWidth;
    this.currentColumns = this.options.columns;

    const breakpoints = this.options.breakpoints;
    const sorted = Object.keys(breakpoints).sort((a, b) => b - a);

    for (const bp of sorted) {
      if (width <= bp) {
        this.currentColumns = breakpoints[bp].columns;
        break;
      }
    }
  }

  handleResize() {
    const prev = this.currentColumns;
    this.calculateColumns();
    if (prev !== this.currentColumns) {
      this.render();
    }
  }

  setItems(items) {
    this.items = items;
    this.render();
  }

  addItems(items) {
    this.items = [...this.items, ...items];
    this.render();
  }

  render() {
    if (!this.container || this.items.length === 0) return;

    const columns = Array.from({ length: this.currentColumns }, () => []);

    this.items.forEach((item, index) => {
      columns[index % this.currentColumns].push(item);
    });

    this.container.style.display = 'grid';
    this.container.style.gridTemplateColumns = `repeat(${this.currentColumns}, 1fr)`;
    this.container.style.gap = `${this.options.gap}px`;
    this.container.style.alignItems = 'start';
  }

  destroy() {
    window.removeEventListener('resize', () => this.handleResize());
  }
}

class InfiniteScroll {
  constructor(options = {}) {
    this.options = Object.assign({
      container: null,
      threshold: 200,
      onLoad: null,
      loadingClass: 'loading-more'
    }, options);

    this.loading = false;
    this.hasMore = true;
    this.page = 0;
    this.init();
  }

  init() {
    if (!this.options.container) return;

    const sentinel = document.createElement('div');
    sentinel.className = 'scroll-sentinel';
    sentinel.style.cssText = 'height:1px;width:100%;';
    this.options.container.parentNode.appendChild(sentinel);

    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.loading && this.hasMore) {
        this.load();
      }
    }, { rootMargin: `${this.options.threshold}px` });

    this.observer.observe(sentinel);
  }

  async load() {
    if (this.loading || !this.hasMore) return;
    this.loading = true;
    this.page++;

    const loader = document.createElement('div');
    loader.className = this.options.loadingClass;
    loader.style.cssText = 'text-align:center;padding:32px 0;grid-column:1/-1;';
    loader.innerHTML = '<div style="width:32px;height:32px;border:2px solid var(--border);border-top-color:var(--accent);border-radius:50%;animation:spin 0.8s linear infinite;margin:0 auto;"></div>';
    this.options.container.appendChild(loader);

    try {
      if (this.options.onLoad) {
        const result = await this.options.onLoad(this.page);
        this.hasMore = result.hasMore !== false;
        if (result.items && result.items.length > 0) {
          this.options.container.appendChild(result.items);
        }
      }
    } catch (e) {
      this.hasMore = false;
    } finally {
      loader.remove();
      this.loading = false;
    }

    if (!this.hasMore && this.observer) {
      this.observer.disconnect();
    }
  }

  destroy() {
    if (this.observer) this.observer.disconnect();
  }
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }
  });
});
