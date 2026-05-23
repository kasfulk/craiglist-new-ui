/* ===================================
   CraigList Redesign — App Logic
   SPA routing, mock data, interactivity
   =================================== */

// ---- Price Formatter ----
function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function parsePrice(str) {
  return parseInt(str.replace(/[^0-9]/g, ''), 10) || 0;
}

// ---- Mock Data ----
const CATEGORIES = [
  { id: 'housing', name: 'Housing', icon: '🏠', color: 'housing', count: 12480,
    subcategories: [
      { name: 'Apartments / Housing', count: 8420, id: 'apts' },
      { name: 'Rooms / Shared', count: 2150, id: 'rooms' },
      { name: 'Rooms Wanted', count: 340, id: 'roomswanted' },
      { name: 'Sublets / Temporary', count: 890, id: 'sublets' },
      { name: 'Housing Swap', count: 45, id: 'housingswap' },
      { name: 'Vacation Rentals', count: 320, id: 'vacation' },
      { name: 'Parking / Storage', count: 180, id: 'parking' },
      { name: 'Office / Commercial', count: 135, id: 'office' },
    ]
  },
  { id: 'forsale', name: 'For Sale', icon: '🏷️', color: 'forsale', count: 28750,
    subcategories: [
      { name: 'Cars & Trucks', count: 9200, id: 'cars' },
      { name: 'Furniture', count: 3400, id: 'furniture' },
      { name: 'Electronics', count: 2800, id: 'electronics' },
      { name: 'Free Stuff', count: 2100, id: 'free' },
      { name: 'Bicycles', count: 980, id: 'bikes' },
      { name: 'Motorcycles', count: 750, id: 'motorcycles' },
      { name: 'Music Instruments', count: 620, id: 'musicinstr' },
      { name: 'Sporting Goods', count: 540, id: 'sporting' },
      { name: 'Tools', count: 480, id: 'tools' },
      { name: 'Garage Sale', count: 390, id: 'garagesale' },
      { name: 'Books', count: 350, id: 'books' },
      { name: 'Clothes + Accessories', count: 290, id: 'clothes' },
      { name: 'Collectibles', count: 210, id: 'collectibles' },
      { name: 'Antiques', count: 180, id: 'antiques' },
    ]
  },
  { id: 'jobs', name: 'Jobs', icon: '💼', color: 'jobs', count: 8920,
    subcategories: [
      { name: 'Software / QA / DBA', count: 3200, id: 'software' },
      { name: 'Web / Info Design', count: 1850, id: 'webdev' },
      { name: 'Admin / Office', count: 980, id: 'admin' },
      { name: 'Customer Service', count: 640, id: 'customerservice' },
      { name: 'Food / Bev / Hosp', count: 580, id: 'foodbev' },
      { name: 'Marketing / PR / Ad', count: 420, id: 'marketing' },
      { name: 'Accounting + Finance', count: 390, id: 'accounting' },
      { name: 'Education', count: 310, id: 'education' },
      { name: 'Medical / Health', count: 280, id: 'medical' },
      { name: 'Art / Media / Design', count: 270, id: 'artmedia' },
    ]
  },
  { id: 'services', name: 'Services', icon: '✨', color: 'services', count: 5630,
    subcategories: [
      { name: 'Computer', count: 1450, id: 'computersvc' },
      { name: 'Creative', count: 980, id: 'creative' },
      { name: 'Beauty', count: 760, id: 'beauty' },
      { name: 'Health / Wellness', count: 540, id: 'healthsvc' },
      { name: 'Legal', count: 420, id: 'legal' },
      { name: 'Lessons', count: 380, id: 'lessons' },
      { name: 'Skilled Trade', count: 350, id: 'skilledtrade' },
      { name: 'Automotive', count: 290, id: 'automotive' },
      { name: 'Household', count: 460, id: 'householdsvc' },
    ]
  },
  { id: 'community', name: 'Community', icon: '🤝', color: 'community', count: 3210,
    subcategories: [
      { name: 'Activities', count: 920, id: 'activities' },
      { name: 'Events', count: 680, id: 'events' },
      { name: 'Volunteers', count: 450, id: 'volunteers' },
      { name: 'Groups', count: 380, id: 'groups' },
      { name: 'Classes', count: 310, id: 'classes' },
      { name: 'Artists', count: 240, id: 'artists' },
      { name: 'Pets', count: 130, id: 'pets' },
      { name: 'Musicians', count: 100, id: 'musicians' },
    ]
  },
  { id: 'gigs', name: 'Gigs', icon: '⚡', color: 'gigs', count: 1840,
    subcategories: [
      { name: 'Computer', count: 520, id: 'computergig' },
      { name: 'Creative', count: 380, id: 'creativegig' },
      { name: 'Labor', count: 420, id: 'laborgig' },
      { name: 'Writing', count: 290, id: 'writinggig' },
      { name: 'Talent', count: 130, id: 'talentgig' },
      { name: 'Event', count: 100, id: 'eventgig' },
    ]
  },
  { id: 'resumes', name: 'Resumes', icon: '📄', color: 'resumes', count: 890,
    subcategories: []
  },
  { id: 'discussion', name: 'Forums', icon: '💬', color: 'discussion', count: 1560,
    subcategories: [
      { name: 'Arts', count: 210, id: 'artsforum' },
      { name: 'Autos', count: 340, id: 'autosforum' },
      { name: 'Food', count: 280, id: 'foodforum' },
      { name: 'Housing', count: 190, id: 'housingforum' },
      { name: 'Money', count: 170, id: 'moneyforum' },
      { name: 'Politics', count: 150, id: 'politicsforum' },
      { name: 'Sports', count: 220, id: 'sportsforum' },
    ]
  }
];

const LOCATIONS = ['San Francisco', 'Oakland', 'Berkeley', 'San Jose', 'Palo Alto', 'Sunnyvale', 'Fremont', 'Daly City', 'Redwood City', 'Santa Cruz'];
const IMAGES = [
  'https://images.unsplash.com/photo-1522708323590-d24db9b5b28a?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560448204-e02f11c2d0d6?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1486007570962-6183e0c8b0fc?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1497366216548-3d2609fc0fec?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1497366820731-2fde5e21a8e1?w=600&h=400&fit=crop',
];

const LISTING_TITLES = {
  housing: [
    'Spacious 2BR in Mission District — In-unit W/D, Roof Deck',
    'Cozy Studio in Nob Hill with Bay Views',
    'Bright 1BR Near BART — Pet Friendly',
    'Luxury Loft in SoMa — Floor-to-Ceiling Windows',
    'Charming Victorian Flat in Haight-Ashbury',
    'Modern 3BR/2BA in Oakland Hills — Garage Included',
    'Sunny Room in Shared Victorian — All Utils Included',
    'Converted Studio in Tenderloin — Available Now',
  ],
  forsale: [
    '2022 MacBook Pro M2 — Like New, Still Under Warranty',
    'Vintage Mid-Century Modern Dresser — Solid Walnut',
    'iPhone 15 Pro Max 256GB — Unlocked',
    'Electric Bike — 500W Motor, 40mi Range',
    'IKEA KALLAX Shelf Unit — Excellent Condition',
    '2019 Honda Civic EX — Low Miles, Clean Title',
    'Professional DJ Setup — Turntables + Mixer + Speakers',
    'Patagonia Down Jacket — Size M, Barely Worn',
  ],
  jobs: [
    'Senior Frontend Engineer — Remote, $180-220K',
    'Marketing Manager — SF Hybrid, Full Benefits',
    'Barista Needed — Marina District Coffee Shop',
    'Data Scientist — ML/AI Focus, Series B Startup',
    'Customer Support Lead — SaaS Company',
    'Line Cook — Farm-to-Table Restaurant in Oakland',
    'UX Designer — FinTech, Competitive Salary + Equity',
    'Delivery Driver — Flexible Hours, Own Vehicle Required',
  ],
  services: [
    'Professional House Cleaning — $99 for First Visit',
    'Expert Mac & PC Repair — Same Day Service',
    'Licensed Electrician — Free Estimates',
    'Professional Photography — Portraits, Events, Real Estate',
    'Mobile Auto Detailing — We Come to You',
    'Tax Preparation — CPA with 15+ Years Experience',
    'Piano Lessons — All Ages, Beginner to Advanced',
    'Moving Help — Strong Movers, Affordable Rates',
  ],
  community: [
    'Free Yoga in the Park — Every Saturday Morning',
    'Book Club: Sci-Fi Edition — Monthly Meetups',
    'Volunteer: Bay Area Beach Cleanup',
    'Running Group — Golden Gate Park Thursdays',
    'Board Game Night — Dice & Drinks in Oakland',
    'Community Garden — Plots Available',
    'Free Coding Workshop for Women — Beginners Welcome',
    'Neighborhood Watch Meeting — Next Tuesday',
  ],
  gigs: [
    'Help Moving Couch — $50, 1hr, This Saturday',
    'Need Photos Edited — Real Estate Images, $100',
    'Yard Cleanup — $30/hr, Weekend Work',
    'Logo Design for Food Truck — Quick Turnaround',
    'Dog Walking — Regular Schedule Preferred',
    'Furniture Assembly — IKEA, This Weekend',
    'Social Media Content Creator — Paid Internship',
    'Event Setup/Tear Down Crew — One-Day Gig',
  ],
};

function generateMockListings(category, count = 12) {
  const listings = [];
  const titles = LISTING_TITLES[category] || LISTING_TITLES.forsale;
  const catInfo = CATEGORIES.find(c => c.id === category) || CATEGORIES[1];

  for (let i = 0; i < count; i++) {
    const title = titles[i % titles.length];
    const hasImage = Math.random() > 0.15;
    const daysAgo = Math.floor(Math.random() * 30);
    const rawPrice = category === 'jobs' || category === 'community'
      ? null
      : category === 'housing'
        ? (Math.floor(Math.random() * 30) + 12) * 100
        : category === 'services'
          ? Math.floor(Math.random() * 200) + 25
          : category === 'gigs'
            ? Math.floor(Math.random() * 80) + 20
            : Math.floor(Math.random() * 5000) + 10;
    const price = rawPrice !== null ? `$${formatPrice(rawPrice)}` : null;

    const descriptions = {
      housing: 'Beautiful living space in a prime Bay Area location. Walking distance to public transit, shops, and restaurants. Well-maintained building with modern amenities. Don\'t miss this opportunity!\n\n• In-unit washer/dryer\n• Hardwood floors\n• Natural light throughout\n• Pet-friendly building\n• Assigned parking available',
      forsale: 'Item is in excellent condition. Smoke-free and pet-free home. Available for pickup in San Francisco, or can arrange shipping at buyer\'s expense. Cash or Venmo accepted.\n\nSerious inquiries only please. Will consider reasonable offers.',
      jobs: 'We\'re looking for talented individuals to join our growing team. Competitive compensation, excellent benefits, and a collaborative work environment. Remote flexibility available for most positions.\n\nPlease send your resume and a brief cover letter explaining why you\'d be a great fit.',
      services: 'Professional, reliable, and affordable. Over 10 years of experience serving the Bay Area. Licensed and insured for your peace of mind. Free estimates — call or text anytime.\n\n✓ Fully licensed & insured\n✓ Same-day service available\n✓ 100% satisfaction guarantee',
      community: 'Join us for this exciting community event! All are welcome. Whether you\'re a beginner or experienced, you\'ll find something to enjoy. Free admission.\n\nPlease RSVP so we can plan accordingly. Looking forward to seeing you there!',
      gigs: 'Quick gig — should take 1-2 hours max. Cash payment upon completion. Easy task, no special skills required. Please respond with your availability.\n\nLocation: San Francisco\nDuration: ~1-2 hours\nPayment: Cash or Venmo',
    };

    listings.push({
      id: `${category}-${i}-${Date.now()}`,
      category,
      categoryColor: catInfo.color,
      categoryName: catInfo.name,
      title: title + (i >= titles.length ? ` (${i + 1})` : ''),
      price,
      location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
      daysAgo,
      timeLabel: daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo} days ago`,
      image: hasImage ? IMAGES[Math.floor(Math.random() * IMAGES.length)] : null,
      hasImage,
      description: descriptions[category] || descriptions.forsale,
      favorited: false,
      tags: [catInfo.name, LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]],
    });
  }
  return listings;
}

function generateMockEvents() {
  const events = [
    { title: 'SF Jazz Festival — Waterfront Stage', month: 'JUN', day: '14', location: 'Pier 39, San Francisco' },
    { title: 'Bay Area Maker Faire 2026', month: 'JUN', day: '21', location: 'San Mateo Event Center' },
    { title: 'Oakland First Fridays Art Walk', month: 'JUN', day: '06', location: 'Telegraph Ave, Oakland' },
    { title: 'Golden Gate Park Sunset Concert', month: 'JUN', day: '28', location: 'Bandshell, GGP' },
    { title: 'Santa Cruz Beach Boardwalk Fest', month: 'JUL', day: '04', location: 'Beach St, Santa Cruz' },
    { title: 'Mission District Murals Tour', month: 'JUN', day: '07', location: '24th St, SF Mission' },
  ];
  return events;
}

// ---- State ----
let currentView = 'home';
let currentCategory = null;
let currentSubcategory = null;
let currentListings = [];
let displayedCount = 8;
let favorites = JSON.parse(localStorage.getItem('cl_favorites') || '[]');
let isDark = localStorage.getItem('cl_theme') === 'dark';

// ---- DOM Helpers ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const CATEGORY_ICONS = {
  housing: '🏠', forsale: '📦', jobs: '💼', services: '✨',
  community: '🤝', gigs: '⚡', resumes: '📄', discussion: '💬',
};

function handleImageError(img, category) {
  img.onerror = null;
  img.style.display = 'none';
  const fallback = document.createElement('div');
  fallback.className = 'image-fallback';
  fallback.innerHTML = `<span class="fallback-icon">${CATEGORY_ICONS[category] || '📋'}</span><span class="fallback-text">Image unavailable</span>`;
  img.parentNode.insertBefore(fallback, img);
}

function showView(viewId) {
  $$('.view').forEach(v => v.classList.add('hidden'));
  const target = $(`#${viewId}`);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('animate-fade');
    setTimeout(() => target.classList.remove('animate-fade'), 300);
  }

  // Update nav active state
  $$('.nav-link').forEach(l => l.classList.remove('active'));
  const route = viewId.replace('View', '');
  const navLink = $(`.nav-link[data-route="${route}"]`);
  if (navLink) navLink.classList.add('active');

  currentView = viewId;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message) {
  const toast = $('#toast');
  const toastMsg = $('#toastMessage');
  toastMsg.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function toggleFavorite(listingId) {
  const idx = favorites.indexOf(listingId);
  if (idx > -1) {
    favorites.splice(idx, 1);
    showToast('Removed from favorites');
  } else {
    favorites.push(listingId);
    showToast('Added to favorites');
  }
  localStorage.setItem('cl_favorites', JSON.stringify(favorites));

  // Update heart icons
  $$(`.listing-favorite[data-id="${listingId}"]`).forEach(btn => {
    btn.classList.toggle('active', favorites.includes(listingId));
  });

  // Update favorites count
  updateFavoritesCount();
}

function updateFavoritesCount() {
  const countEl = $('#favoritesCount');
  if (countEl) countEl.textContent = `${favorites.length} saved listing${favorites.length !== 1 ? 's' : ''}`;
}

// ---- Render Functions ----
function renderCategories() {
  const grid = $('#categoryGrid');
  grid.innerHTML = CATEGORIES.map((cat, i) => `
    <div class="category-card cat-${cat.color} animate-in" data-category="${cat.id}" style="animation-delay: ${i * 0.05}s">
      <div class="category-icon">${cat.icon}</div>
      <span class="category-card-name">${cat.name}</span>
      <span class="category-card-count">${cat.count.toLocaleString()} listings</span>
    </div>
  `).join('');

  grid.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const catId = card.dataset.category;
      navigateToCategory(catId);
    });
  });
}

function renderFeaturedListings(filter = 'all') {
  const grid = $('#featuredListings');
  let allListings = [];

  if (filter === 'all') {
    ['housing', 'forsale', 'jobs', 'services'].forEach(cat => {
      allListings.push(...generateMockListings(cat, 3));
    });
  } else {
    allListings = generateMockListings(filter, 8);
  }

  // Shuffle
  allListings.sort(() => Math.random() - 0.5);
  currentListings = allListings;
  displayedCount = 8;

  grid.innerHTML = allListings.slice(0, displayedCount).map(l => createListingCard(l)).join('');
  attachListingEvents(grid);
  $('#loadMoreBtn').classList.toggle('hidden', allListings.length <= displayedCount);
}

function createListingCard(listing) {
  const isFav = favorites.includes(listing.id);
  return `
    <div class="listing-card" data-listing-id="${listing.id}">
      <div class="listing-image">
        ${listing.hasImage
          ? `<img src="${listing.image}" alt="${listing.title}" loading="lazy" onerror="handleImageError(this,'${listing.category}')">`
          : `<div class="image-fallback"><span class="fallback-icon">${CATEGORY_ICONS[listing.category] || '📋'}</span><span class="fallback-text">No image</span></div>`
        }
        <span class="listing-badge badge-${listing.categoryColor}">${listing.categoryName}</span>
        <button class="listing-favorite ${isFav ? 'active' : ''}" data-id="${listing.id}" aria-label="Toggle favorite">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="listing-content">
        ${listing.price ? `<div class="listing-price">${listing.price}</div>` : ''}
        <div class="listing-title">${listing.title}</div>
        <div class="listing-meta">
          <span class="listing-meta-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${listing.location}
          </span>
          <span class="listing-meta-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${listing.timeLabel}
          </span>
        </div>
      </div>
    </div>
  `;
}

function attachListingEvents(container) {
  container.querySelectorAll('.listing-favorite').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
      const isFav = favorites.includes(btn.dataset.id);
      btn.classList.toggle('active', isFav);
      btn.querySelector('svg').setAttribute('fill', isFav ? 'currentColor' : 'none');
    });
  });

  container.querySelectorAll('.listing-card').forEach(card => {
    card.addEventListener('click', () => {
      const listingId = card.dataset.listingId;
      const listing = findListingById(listingId);
      if (listing) navigateToDetail(listing);
    });
  });
}

function findListingById(id) {
  // Try to find from current listings
  let listing = currentListings.find(l => l.id === id);
  if (listing) return listing;

  // Reconstruct from id pattern: category-index-timestamp
  const parts = id.split('-');
  const category = parts[0];
  const listings = generateMockListings(category, 12);
  return listings.find(l => l.id === id) || listings[0];
}

function renderEvents() {
  const grid = $('#eventsGrid');
  const events = generateMockEvents();
  grid.innerHTML = events.map(e => `
    <div class="event-card">
      <div class="event-date">
        <span class="month">${e.month}</span>
        <span class="day">${e.day}</span>
      </div>
      <div class="event-info">
        <h4>${e.title}</h4>
        <p>${e.location}</p>
      </div>
    </div>
  `).join('');
}

function navigateToCategory(catId) {
  const cat = CATEGORIES.find(c => c.id === catId);
  if (!cat) return;
  currentCategory = cat;

  $('#categoryBreadcrumbCurrent').textContent = cat.name;

  if (cat.subcategories.length > 0) {
    const detail = $('#categoryDetail');
    detail.innerHTML = `
      <div class="section-header" style="margin-bottom:24px;">
        <h2 class="page-title">${cat.icon} ${cat.name}</h2>
      </div>
      <div class="subcategory-grid">
        ${cat.subcategories.map(sub => `
          <a class="subcategory-item" data-category="${cat.id}" data-subcategory="${sub.id}" data-subname="${sub.name}">
            <span>${sub.name}</span>
            <span class="subcategory-count">${sub.count.toLocaleString()}</span>
          </a>
        `).join('')}
      </div>
    `;
    detail.querySelectorAll('.subcategory-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToListings(cat.id, item.dataset.subcategory, item.dataset.subname);
      });
    });
  } else {
    navigateToListings(cat.id, null, cat.name);
    return;
  }

  showView('categoryView');
}

function navigateToListings(categoryId, subcategoryId, subcategoryName) {
  currentCategory = CATEGORIES.find(c => c.id === categoryId);
  currentSubcategory = subcategoryId;
  currentListings = generateMockListings(categoryId, 16);

  $('#listingsBreadcrumbCategory').textContent = currentCategory.name;
  $('#listingsBreadcrumbCategory').dataset.route = 'categories';
  $('#listingsBreadcrumbSubcat').textContent = subcategoryName || currentCategory.name;
  $('#listingsTitle').textContent = subcategoryName || currentCategory.name;

  renderListingGrid();
  showView('listingsView');
}

function renderListingGrid(viewMode = 'grid') {
  const grid = $('#listingsGrid');
  grid.className = `listing-grid${viewMode === 'list' ? ' list-view' : ''}`;
  grid.innerHTML = currentListings.map(l => createListingCard(l)).join('');
  attachListingEvents(grid);
}

function navigateToDetail(listing) {
  const breadcrumbCat = $('#detailBreadcrumbCat');
  breadcrumbCat.textContent = listing.categoryName;
  breadcrumbCat.dataset.route = 'categories';
  // Override click to go to right category
  breadcrumbCat.onclick = (e) => {
    e.preventDefault();
    navigateToCategory(listing.category);
  };

  $('#detailBreadcrumbTitle').textContent = listing.title.substring(0, 40) + (listing.title.length > 40 ? '...' : '');

  const content = $('#detailContent');
  content.innerHTML = `
    <div class="detail-hero">
      <div class="detail-gallery">
        ${listing.hasImage
          ? `<img src="${listing.image}" alt="${listing.title}" onerror="handleImageError(this,'${listing.category}')">`
          : `<div class="image-fallback detail-fallback"><span class="fallback-icon">${CATEGORY_ICONS[listing.category] || '📋'}</span><span class="fallback-text">No image available</span></div>`
        }
      </div>
      <div class="detail-sidebar">
        <div class="detail-price-card">
          ${listing.price ? `<div class="detail-price">${listing.price}</div>` : '<div class="detail-price" style="font-size:18px;">Contact for details</div>'}
          <div class="detail-title">${listing.title}</div>
          <div class="detail-info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${listing.location}
          </div>
          <div class="detail-info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Posted ${listing.timeLabel}
          </div>
          <div class="detail-info-row">
            <span class="listing-badge badge-${listing.categoryColor}" style="font-size:10px;">${listing.categoryName}</span>
          </div>
          <div class="detail-actions" style="margin-top:16px;">
            <button class="btn btn-contact" onclick="showToast('Contact info would appear here — this is an MVP demo')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Reply to This Post
            </button>
            <button class="btn btn-outline" onclick="toggleFavorite('${listing.id}'); showToast(favorites.includes('${listing.id}') ? 'Added to favorites' : 'Removed from favorites')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${favorites.includes(listing.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              ${favorites.includes(listing.id) ? 'Saved' : 'Save to Favorites'}
            </button>
          </div>
        </div>
        <div class="detail-safety-card">
          <h4>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Safety Tips
          </h4>
          <p>Meet in a public place. Never wire money. Deal locally. If it sounds too good to be true, it probably is.</p>
        </div>
      </div>
    </div>
    <div class="detail-description">
      <h3>Description</h3>
      <p>${listing.description}</p>
      <div class="detail-tags">
        ${listing.tags.map(t => `<span class="listing-tag">${t}</span>`).join('')}
      </div>
    </div>
  `;

  showView('detailView');
}

function renderFavorites() {
  const grid = $('#favoritesGrid');
  const emptyState = $('#emptyFavorites');
  updateFavoritesCount();

  if (favorites.length === 0) {
    grid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.classList.remove('hidden');

  // Generate listings from favorite IDs
  const favListings = favorites.map(id => findListingById(id)).filter(Boolean);
  grid.innerHTML = favListings.map(l => createListingCard(l)).join('');
  attachListingEvents(grid);
}

function handleSearch(query, category = 'all') {
  if (!query.trim()) return;

  const allListings = [];
  const cats = category === 'all'
    ? ['housing', 'forsale', 'jobs', 'services', 'community', 'gigs']
    : [category];

  cats.forEach(cat => {
    allListings.push(...generateMockListings(cat, 6));
  });

  // Filter by query (simple text match on title)
  const q = query.toLowerCase();
  const filtered = allListings.filter(l =>
    l.title.toLowerCase().includes(q) ||
    l.categoryName.toLowerCase().includes(q) ||
    l.location.toLowerCase().includes(q)
  );

  const grid = $('#searchResultsGrid');
  const emptyState = $('#emptySearch');
  const titleEl = $('#searchResultsTitle');
  const countEl = $('#searchResultsCount');
  const breadcrumbEl = $('#searchBreadcrumb');

  titleEl.textContent = `Results for "${query}"`;
  breadcrumbEl.textContent = `Search: ${query}`;

  if (filtered.length === 0) {
    grid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    countEl.textContent = 'No listings found';
  } else {
    emptyState.classList.add('hidden');
    grid.classList.remove('hidden');
    countEl.textContent = `${filtered.length} listing${filtered.length !== 1 ? 's' : ''} found`;
    grid.innerHTML = filtered.map(l => createListingCard(l)).join('');
    attachListingEvents(grid);
  }

  showView('searchView');
}

// ---- Navigation ----
function navigate(route) {
  switch (route) {
    case 'home':
      showView('homeView');
      break;
    case 'categories':
      // Show categories overview
      currentCategory = null;
      const detail = $('#categoryDetail');
      detail.innerHTML = `
        <div class="section-header" style="margin-bottom:24px;">
          <h2 class="page-title">All Categories</h2>
        </div>
        <div class="subcategory-grid">
          ${CATEGORIES.map(cat => `
            <a class="subcategory-item" data-category="${cat.id}">
              <span>${cat.icon} ${cat.name}</span>
              <span class="subcategory-count">${cat.count.toLocaleString()}</span>
            </a>
          `).join('')}
        </div>
      `;
      detail.querySelectorAll('.subcategory-item').forEach(item => {
        item.addEventListener('click', (e) => {
          e.preventDefault();
          navigateToCategory(item.dataset.category);
        });
      });
      $('#categoryBreadcrumbCurrent').textContent = 'Categories';
      showView('categoryView');
      break;
    case 'favorites':
      renderFavorites();
      showView('favoritesView');
      break;
    case 'post':
      showView('postView');
      break;
    default:
      showView('homeView');
  }

  // Close mobile nav
  closeMobileNav();
}

function closeMobileNav() {
  $('#mobileNav').classList.remove('active');
  $('#mobileNavOverlay').classList.remove('active');
}

// ---- Theme ----
function applyTheme() {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  localStorage.setItem('cl_theme', isDark ? 'dark' : 'light');
}

function toggleTheme() {
  isDark = !isDark;
  applyTheme();
}

// ---- Initialize ----
function init() {
  applyTheme();

  // Render static sections
  renderCategories();
  renderFeaturedListings();
  renderEvents();

  // Nav link clicks
  $$('[data-route]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.route);
    });
  });

  // Hero search
  $('#heroSearchBtn').addEventListener('click', () => {
    const query = $('#heroSearch').value;
    const category = $('#heroCategory').value;
    if (query.trim()) handleSearch(query, category);
  });

  $('#heroSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = e.target.value;
      const category = $('#heroCategory').value;
      if (query.trim()) handleSearch(query, category);
    }
  });

  // Suggestion tags
  $$('.suggestion-tag').forEach(tag => {
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      const query = tag.dataset.query;
      $('#heroSearch').value = query;
      handleSearch(query);
    });
  });

  // Featured tabs
  $$('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderFeaturedListings(tab.dataset.filter);
    });
  });

  // Load more
  $('#loadMoreBtn').addEventListener('click', () => {
    displayedCount += 8;
    const grid = $('#featuredListings');
    const currentHTML = grid.innerHTML;
    const newListings = currentListings.slice(displayedCount - 8, displayedCount);
    if (newListings.length > 0) {
      grid.innerHTML += newListings.map(l => createListingCard(l)).join('');
      attachListingEvents(grid);
    }
    if (displayedCount >= currentListings.length) {
      $('#loadMoreBtn').classList.add('hidden');
    }
  });

  // Region pills
  $$('.region-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      $$('.region-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      showToast(`Region set to ${pill.textContent}`);
    });
  });

  // Theme toggle
  $('#themeToggle').addEventListener('click', toggleTheme);

  // Hamburger menu
  $('#hamburger').addEventListener('click', () => {
    $('#mobileNav').classList.toggle('active');
    $('#mobileNavOverlay').classList.toggle('active');
  });
  $('#mobileNavOverlay').addEventListener('click', closeMobileNav);

  // Sort select
  $('#sortSelect')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'price-low') currentListings.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    else if (val === 'price-high') currentListings.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    else if (val === 'oldest') currentListings.sort((a, b) => b.daysAgo - a.daysAgo);
    else currentListings.sort((a, b) => a.daysAgo - b.daysAgo);
    renderListingGrid($('#gridViewBtn').classList.contains('active') ? 'grid' : 'list');
  });

  // View toggle
  $('#gridViewBtn')?.addEventListener('click', () => {
    $('#gridViewBtn').classList.add('active');
    $('#listViewBtn').classList.remove('active');
    renderListingGrid('grid');
  });
  $('#listViewBtn')?.addEventListener('click', () => {
    $('#listViewBtn').classList.add('active');
    $('#gridViewBtn').classList.remove('active');
    renderListingGrid('list');
  });

  // Filters
  $('#applyFilters')?.addEventListener('click', () => {
    showToast('Filters applied (MVP demo)');
  });

  // Post form
  $('#postForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Listing published! (MVP demo — no backend)');
  });

  // Post form — dynamic subcategories
  $('#postCategory')?.addEventListener('change', (e) => {
    const cat = CATEGORIES.find(c => c.id === e.target.value);
    const subcat = $('#postSubcategory');
    subcat.innerHTML = '<option value="">Select subcategory</option>';
    if (cat && cat.subcategories.length > 0) {
      cat.subcategories.forEach(sub => {
        subcat.innerHTML += `<option value="${sub.id}">${sub.name}</option>`;
      });
    }
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = $('#navbar');
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Global delegated image error handler (catches any missed onerror)
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && !img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = 'true';
      const card = img.closest('.listing-card, .detail-gallery');
      const category = card?.dataset?.listingId?.split('-')[0] || img.dataset.category || 'forsale';
      handleImageError(img, category);
    }
  }, true);
}

document.addEventListener('DOMContentLoaded', init);