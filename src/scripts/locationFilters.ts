interface FilterState {
  search: string;
  category: string;
  region: string;
  fish: string;
  tackle: string;
  water: string;
}

export function initFilters() {
  const gridView = document.getElementById('grid-view');
  const mapView = document.getElementById('map-view');
  const pagination = document.getElementById('pagination');
  const tabs = document.querySelectorAll('#view-tabs button');
  const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
  const categorySelect = document.querySelector('select') as HTMLSelectElement;
  const locationCards = document.querySelectorAll('.location-card');
  const filterTriggers = document.querySelectorAll('.filter-trigger');
  const resetBtn = document.getElementById('reset-filters');
  const filterStatus = document.getElementById('filter-status');
  const filterCountText = document.getElementById('filter-count-text');

  // Filter sections for conditional display
  const fishSection = document.getElementById('fish-filter-section');
  const tackleSection = document.getElementById('tackle-filter-section');

  if (!gridView && !mapView) return;

  let currentFilters: FilterState = {
    search: '',
    category: 'Все категории',
    region: '',
    fish: '',
    tackle: '',
    water: ''
  };

  const urlParams = new URLSearchParams(window.location.search);
  const waterParam = urlParams.get('water');
  if (waterParam) {
    currentFilters.water = waterParam.toLowerCase();
  }

  // Initial apply will be called after function definitions
  
  function applyFilters() {
    let visibleCount = 0;
    let activeLayouts = new Set<string>();

    locationCards.forEach((card) => {
      const c = card as HTMLElement;
      const title = c.dataset.title?.toLowerCase() || '';
      const desc = c.dataset.description?.toLowerCase() || '';
      const category = c.dataset.category || '';
      const region = c.dataset.region || '';
      const fish = c.dataset.fish?.split(',') || [];
      const tackle = c.dataset.tackle?.split(',') || [];
      const water = c.dataset.water?.split(',') || [];
      const layout = c.dataset.layout || 'fishing';

      const matchesSearch = currentFilters.search === '' || 
        title.includes(currentFilters.search.toLowerCase()) || 
        desc.includes(currentFilters.search.toLowerCase());
      
      const matchesCategory = currentFilters.category === 'Все категории' || 
        category === currentFilters.category;
      
      const matchesRegion = currentFilters.region === '' || 
        region === currentFilters.region || 
        (currentFilters.region === 'fixed' && region !== '');
      
      const matchesFish = currentFilters.fish === '' || 
        fish.includes(currentFilters.fish);
      
      const matchesTackle = currentFilters.tackle === '' || 
        tackle.includes(currentFilters.tackle);

      const matchesWater = currentFilters.water === '' ||
        water.some(w => w.toLowerCase() === currentFilters.water.toLowerCase());

      if (matchesSearch && matchesCategory && matchesRegion && matchesFish && matchesTackle && matchesWater) {
        (c.parentElement as HTMLElement).style.display = 'block';
        visibleCount++;
        activeLayouts.add(layout);
      } else {
        (c.parentElement as HTMLElement).style.display = 'none';
      }
    });

    if (fishSection || tackleSection) {
      const tourismWaterTypes = ['лес', 'горы', 'походы', 'грибы', 'ягода', 'сплавы'];
      const tourismCategories = ['Лес', 'Горы', 'Походы'];
      
      const isTourismWater = currentFilters.water !== '' && tourismWaterTypes.includes(currentFilters.water);
      const isTourismCategory = currentFilters.category !== 'Все категории' && tourismCategories.includes(currentFilters.category);
      
      const hasFishingItems = Array.from(locationCards).some(card => {
        const c = card as HTMLElement;
        const layout = c.dataset.layout || 'fishing';
        return layout === 'fishing' && (c.parentElement as HTMLElement).style.display !== 'none';
      });

      const showFishingFilters = !isTourismWater && !isTourismCategory && hasFishingItems;
      
      if (showFishingFilters) {
        fishSection?.classList.remove('hidden');
        tackleSection?.classList.remove('hidden');
      } else {
        fishSection?.classList.add('hidden');
        tackleSection?.classList.add('hidden');
        currentFilters.fish = '';
        currentFilters.tackle = '';
      }
    }

    updateUI(visibleCount);
    window.dispatchEvent(new CustomEvent('filter-locations', { detail: { ...currentFilters } }));
  }

  function updateUI(visibleCount: number) {
    filterTriggers.forEach((trigger) => {
      const t = trigger as HTMLElement;
      const type = t.dataset.filterType;
      const value = t.dataset.filterValue;
      
      if (
        (type === 'region' && currentFilters.region === value) ||
        (type === 'fish' && currentFilters.fish === value) ||
        (type === 'tackle' && currentFilters.tackle === value) ||
        (type === 'water' && currentFilters.water === value)
      ) {
        t.classList.add('ring-2', 'ring-orange-500', 'border-orange-500/50');
      } else {
        t.classList.remove('ring-2', 'ring-orange-500', 'border-orange-500/50');
      }
    });

    const hasActiveFilters = currentFilters.search !== '' || 
      currentFilters.category !== 'Все категории' || 
      (currentFilters.region !== '' && currentFilters.region !== 'fixed') || 
      currentFilters.fish !== '' || 
      currentFilters.tackle !== '' ||
      currentFilters.water !== '';

    if (hasActiveFilters) {
      resetBtn?.classList.remove('hidden');
      resetBtn?.classList.add('flex');
      filterStatus?.classList.remove('hidden');
      filterStatus?.classList.add('flex');
      if (filterCountText) filterCountText.textContent = `Найдено локаций: ${visibleCount}`;
    } else {
      resetBtn?.classList.add('hidden');
      resetBtn?.classList.remove('flex');
      filterStatus?.classList.add('hidden');
      filterStatus?.classList.remove('flex');
    }
  }

  resetBtn?.addEventListener('click', () => {
    const regionWasFixed = currentFilters.region === 'fixed';
    currentFilters = {
      search: '',
      category: 'Все категории',
      region: regionWasFixed ? 'fixed' : '',
      fish: '',
      tackle: '',
      water: ''
    };
    if (searchInput) searchInput.value = '';
    if (categorySelect) categorySelect.value = 'Все категории';
    applyFilters();
  });

  searchInput?.addEventListener('input', (e) => {
    currentFilters.search = (e.target as HTMLInputElement).value;
    applyFilters();
  });

  categorySelect?.addEventListener('change', (e) => {
    currentFilters.category = (e.target as HTMLSelectElement).value;
    applyFilters();
  });

  filterTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const t = trigger as HTMLElement;
      const type = t.dataset.filterType as keyof FilterState;
      const value = t.dataset.filterValue || '';

      if (currentFilters[type] === value) {
        currentFilters[type] = '';
      } else {
        currentFilters[type] = value;
      }

      applyFilters();
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const view = (tab as HTMLElement).dataset.view;

      tabs.forEach((t) => {
        t.classList.remove(
          'bg-orange-500',
          'text-white',
          'shadow-md',
          'shadow-orange-500/20',
        );
        t.classList.add('text-slate-400', 'text-slate-500', 'hover:text-slate-200', 'hover:text-slate-900');
      });
      tab.classList.remove('text-slate-400', 'text-slate-500', 'hover:text-slate-200', 'hover:text-slate-900');
      tab.classList.add(
        'bg-orange-500',
        'text-white',
        'shadow-md',
        'shadow-orange-500/20',
      );

      if (view === 'grid') {
        gridView?.classList.remove('hidden');
        gridView?.classList.add('block');
        mapView?.classList.add('hidden');
        mapView?.classList.remove('block');
        pagination?.classList.remove('hidden');
        pagination?.classList.add('flex');
      } else {
        gridView?.classList.add('hidden');
        gridView?.classList.remove('block');
        mapView?.classList.remove('hidden');
        mapView?.classList.add('block');
        pagination?.classList.add('hidden');
        pagination?.classList.remove('flex');
        
        window.dispatchEvent(new Event('resize'));
        window.dispatchEvent(new CustomEvent('filter-locations', { detail: { ...currentFilters } }));
      }
    });
  });

  window.addEventListener('set-region-filter', (event: any) => {
    currentFilters.region = event.detail;
    applyFilters();
  });

  // Apply filters initially (e.g., from URL params)
  applyFilters();
}
