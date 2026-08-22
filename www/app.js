/**
 * KinPulse - Generational Family Communication Platform
 * Core Application Logic & Reactive State Management
 */

// Initial State Definition
const INITIAL_STATE = {
  activeMemberId: 'sarah',
  activeTab: 'hearth',
  fridgeMode: false,
  elderMode: false,
  members: [
    { id: 'sarah', name: 'Sarah Vance', role: 'Mom / Family Lead', age: 38, avatar: '👩‍💼', color: 'rose', battery: 84, location: 'Downtown Office', status: 'At Work', mood: '⚡ Energized', xp: 420, level: 5 },
    { id: 'david', name: 'David Vance', role: 'Dad / Coach', age: 40, avatar: '👨‍🔧', color: 'blue', battery: 67, location: 'West End Tech Park', status: 'In Meeting', mood: '☕ Busy', xp: 380, level: 4 },
    { id: 'helen', name: 'Grandma Helen', role: 'Grandmother / Storyteller', age: 72, avatar: '👵', color: 'amber', battery: 92, location: 'Oakridge Senior Center', status: 'Safe at Craft Club', mood: '😊 Peaceful', xp: 950, level: 10 },
    { id: 'maya', name: 'Maya Vance', role: 'Teen / High Schooler', age: 15, avatar: '👧', color: 'purple', battery: 42, location: 'Lincoln High School', status: 'In Biology Lab', mood: '🎧 Focused', xp: 620, level: 7 },
    { id: 'liam', name: 'Liam Vance', role: 'Junior / 4th Grade', age: 9, avatar: '👦', color: 'emerald', battery: 19, location: 'Sunnyvale Elementary', status: 'Soccer Practice', mood: '🚀 Hyper', xp: 540, level: 6 }
  ],
  announcement: {
    title: "🎉 Grandpa's 75th Jubilee Dinner",
    date: "This Saturday, 6:30 PM",
    text: "We are meeting at Bella Italia on 4th Ave! Liam & Maya remember to bring your secret memory scrapbooks. David is picking up Grandma at 5:45 PM.",
    author: "Sarah",
    pinned: true
  },
  dinnerPoll: {
    question: "What should we cook for dinner tonight?",
    options: [
      { id: 'opt1', title: '🌮 Homemade Beef & Bean Tacos', votes: 3, voters: ['David', 'Liam', 'Maya'] },
      { id: 'opt2', title: '🍲 Thai Coconut Vegetable Curry', votes: 2, voters: ['Sarah', 'Helen'] },
      { id: 'opt3', title: '🍕 DIY Woodfire Margherita Pizza', votes: 1, voters: [] }
    ],
    userVoted: 'opt1'
  },
  chatChannels: {
    'all-family': {
      name: '🏠 Living Room (All Family)',
      description: 'The general family hub for updates, check-ins, and laughs',
      messages: [
        { id: 1, sender: 'helen', name: 'Grandma Helen', text: 'Good morning my loves! I just finished baking fresh batch of cinnamon buns for when you all get home.', time: '08:15 AM', type: 'text' },
        { id: 2, sender: 'liam', name: 'Liam', text: 'OMG YES GRANDMA!! Can I have two after soccer practice pleeease? ⚽🤤', time: '08:18 AM', type: 'text' },
        { id: 3, sender: 'sarah', name: 'Sarah (Mom)', text: 'Save some for dinner dessert! Remember Liam, David is picking you up from field #2 at 4:30 PM.', time: '08:22 AM', type: 'text' },
        { id: 4, sender: 'david', name: 'David (Dad)', text: 'Got it on my KinCal! I have my coaching whistle ready. 🚗', time: '08:30 AM', type: 'text' },
        { id: 5, sender: 'maya', name: 'Maya', text: 'Hey guys, listen to this quick audio idea for Grandpa’s surprise video!', time: '09:05 AM', type: 'voice', duration: '0:28', transcript: 'I was thinking we can record a 10-second clip from all the cousins across the country and stitch it together!' }
      ]
    },
    'parents': {
      name: '🔒 Parents Huddle',
      description: 'Private coordination space for Mom & Dad',
      messages: [
        { id: 101, sender: 'sarah', name: 'Sarah', text: 'Did you confirm the reservation at Bella Italia for Saturday?', time: '07:45 AM', type: 'text' },
        { id: 102, sender: 'david', name: 'David', text: 'Yes, table for 8 with high booster just in case cousin Noah joins. Deposit paid.', time: '08:00 AM', type: 'text' },
        { id: 103, sender: 'sarah', name: 'Sarah', text: 'Awesome. Also check Liam’s phone battery, it’s down to 19%.', time: '09:12 AM', type: 'text' }
      ]
    },
    'kids': {
      name: '🎮 Kids Zone',
      description: 'Maya and Liam sibling chore trade & game room',
      messages: [
        { id: 201, sender: 'maya', name: 'Maya', text: 'Liam if you empty the dishwasher today I will give you my 50 chore XP points so you can get the Minecraft pack!', time: 'Yesterday', type: 'text' },
        { id: 202, sender: 'liam', name: 'Liam', text: 'DEAL! Doing it right after school! 🤝', time: 'Yesterday', type: 'text' }
      ]
    },
    'grandma-direct': {
      name: '👵 Grandma Helen (1-on-1)',
      description: 'Direct care & loving moments with Grandma',
      messages: [
        { id: 301, sender: 'helen', name: 'Grandma Helen', text: 'Darling Sarah, the pharmacy delivered my new vitamins. Everything is in order.', time: '10:00 AM', type: 'text' },
        { id: 302, sender: 'sarah', name: 'Sarah', text: 'Wonderful Mom! I will be over at 5 PM to help you review the weekend schedule.', time: '10:05 AM', type: 'text' }
      ]
    }
  },
  activeChannel: 'all-family',
  calendarEvents: [
    { id: 1, title: '⚽ Liam Soccer League Quarterfinals', date: '2026-08-21', time: '04:30 PM - 06:00 PM', location: 'Central Park Turf #2', member: 'liam', rideAssigned: 'David (Dad)', color: 'emerald', category: 'Sports' },
    { id: 2, title: '🩺 Grandma Helen Cardiology Checkup', date: '2026-08-22', time: '10:00 AM - 11:30 AM', location: 'Mercy Heart Pavilion', member: 'helen', rideAssigned: 'Sarah (Mom)', color: 'amber', category: 'Health' },
    { id: 3, title: '🎻 Maya High School Chamber Orchestra', date: '2026-08-22', time: '07:00 PM - 09:00 PM', location: 'Lincoln Performing Arts Hall', member: 'maya', rideAssigned: 'David & Sarah', color: 'purple', category: 'School' },
    { id: 4, title: '🎉 Grandpa 75th Family Jubilee Dinner', date: '2026-08-23', time: '06:30 PM - 09:30 PM', location: 'Bella Italia Ristorante', member: 'sarah', rideAssigned: 'All Family', color: 'rose', category: 'Milestone' },
    { id: 5, title: '🧺 Family Sunday Garden & Garage Clean', date: '2026-08-24', time: '09:00 AM - 12:00 PM', location: 'Home Yard', member: 'david', rideAssigned: 'N/A', color: 'blue', category: 'Home' }
  ],
  groceries: [
    { id: 1, name: 'Organic Honeycrisp Apples (6 pk)', category: 'Produce', completed: false, addedBy: 'Sarah' },
    { id: 2, name: 'Fresh Baby Spinach (1 lb)', category: 'Produce', completed: true, addedBy: 'David' },
    { id: 3, name: 'Whole Oat Milk (2 cartons)', category: 'Dairy', completed: false, addedBy: 'Maya' },
    { id: 4, name: 'Greek Plain Yogurt (32 oz)', category: 'Dairy', completed: false, addedBy: 'Helen' },
    { id: 5, name: 'Sourdough Artisanal Bread', category: 'Bakery', completed: true, addedBy: 'Sarah' },
    { id: 6, name: 'Cinnamon & Vanilla Extract', category: 'Pantry', completed: false, addedBy: 'Helen' },
    { id: 7, name: 'Eco-friendly Dishwasher Pods', category: 'Household', completed: false, addedBy: 'David' }
  ],
  chores: [
    { id: 1, title: 'Empty & Reload Dishwasher', assignedTo: 'liam', xp: 40, streak: 4, completed: false, icon: '🍽️', priority: 'High' },
    { id: 2, title: 'Walk Buddy the Golden Retriever', assignedTo: 'maya', xp: 50, streak: 8, completed: true, icon: '🐕', priority: 'Medium' },
    { id: 3, title: 'Fold Laundry Baskets', assignedTo: 'maya', xp: 45, streak: 2, completed: false, icon: '👕', priority: 'Medium' },
    { id: 4, title: 'Feed & Refresh Water for Goldfish', assignedTo: 'liam', xp: 20, streak: 12, completed: true, icon: '🐠', priority: 'Low' },
    { id: 5, title: 'Sort Recycling & Paper Bins', assignedTo: 'david', xp: 35, streak: 5, completed: false, icon: '♻️', priority: 'Medium' },
    { id: 6, title: 'Water Garden Herbs & Orchids', assignedTo: 'helen', xp: 30, streak: 15, completed: true, icon: '🪴', priority: 'Low' }
  ],
  safeZones: [
    { name: 'Vance Home Sanctuary', address: '742 Evergreen Terrace', radius: '150m', status: 'Primary Geofence', membersInside: ['Helen'] },
    { name: 'Lincoln High School', address: '1200 Lincoln Way', radius: '300m', status: 'School Geofence', membersInside: ['Maya'] },
    { name: 'Sunnyvale Elementary & Field', address: '450 Sunnyvale Ave', radius: '250m', status: 'School & Sports', membersInside: ['Liam'] },
    { name: 'West End Tech Center', address: '800 Innovation Blvd', radius: '200m', status: 'Workplace', membersInside: ['David'] },
    { name: 'Downtown Civic Tower', address: '100 Plaza Central', radius: '150m', status: 'Workplace', membersInside: ['Sarah'] }
  ],
  medications: [
    { id: 1, name: 'Lisinopril 10mg (Blood Pressure)', time: '08:00 AM with Breakfast', status: 'Taken ✓', for: 'Helen', color: 'emerald' },
    { id: 2, name: 'Vitamin D3 & Calcium 1000 IU', time: '12:30 PM with Lunch', status: 'Taken ✓', for: 'Helen', color: 'emerald' },
    { id: 3, name: 'Metformin 500mg (Glucose Care)', time: '07:30 PM with Dinner', status: 'Pending 🔔', for: 'Helen', color: 'amber' }
  ],
  memories: [
    {
      id: 1,
      title: 'Summer Lake Tahoe Camping 2025',
      date: 'July 14, 2025',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=600&q=80',
      description: 'Liam caught his very first trout with Grandpa! Maya kayaked across Emerald Bay in record time.',
      tags: ['#Vacation', '#Nature', '#Grandpa'],
      likes: 12
    },
    {
      id: 2,
      title: 'Maya High School Science Fair 1st Prize',
      date: 'April 22, 2025',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80',
      description: 'Maya’s solar-powered algae bioreactor took 1st place in the Regional STEM Olympiad!',
      tags: ['#ProudMoments', '#Maya', '#STEM'],
      likes: 18
    },
    {
      id: 3,
      title: 'Grandma’s 70th Birthday Garden Gala',
      date: 'September 18, 2023',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
      description: 'All 4 generations together under the fairy lights in the backyard. Pure magic.',
      tags: ['#Grandma', '#Milestone', '#Generations'],
      likes: 24
    }
  ],
  heirloomRecipe: {
    title: "Grandma Helen's Secret Fluffy Cinnamon Rolls",
    prepTime: "25 mins",
    bakeTime: "22 mins",
    servings: "12 rolls",
    secretTip: "Warm the whole milk with 1 tbsp of raw honey before proofing the yeast for an ultra-pillowy crumb!",
    ingredients: [
      "3 1/2 cups All-Purpose Unbleached Flour",
      "1 cup Whole Organic Milk (warmed to 110°F)",
      "1 packet Active Dry Yeast (2 1/4 tsp)",
      "1/3 cup Granulated Cane Sugar + 1 tbsp Honey",
      "1/3 cup Salted Butter (melted & cooled)",
      "2 Large Farm Eggs (room temperature)",
      "Filling: 1/3 cup Soft Butter, 3/4 cup Dark Brown Sugar, 2 1/2 tbsp Ceylon Cinnamon",
      "Icing: 4 oz Cream Cheese, 1/4 cup Butter, 1 1/2 cups Powdered Sugar, 1 tsp Vanilla"
    ],
    steps: [
      "Whisk warm milk, honey, and yeast in a bowl. Let foam for 7 minutes until aromatic.",
      "In a stand mixer with dough hook, blend flour, sugar, eggs, butter, and yeast mixture until soft and elastic (8 mins).",
      "Cover with a warm damp cloth and let rise in a draft-free spot for 1 hour until doubled.",
      "Roll dough onto a floured surface into a 16x12 inch rectangle. Slather with soft butter and generously pack the cinnamon-sugar mix.",
      "Roll tightly into a log, slice into 12 equal rounds with unflavored dental floss, and place in a buttered baking dish.",
      "Bake at 350°F (175°C) for 20-22 minutes until golden. Smear luscious cream cheese icing while warm!"
    ]
  }
};

// Global Reactive State
let appState = loadState();

function loadState() {
  const saved = localStorage.getItem('kinpulse_state_v1');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not parse local state, resetting to default.', e);
    }
  }
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

function saveState() {
  localStorage.setItem('kinpulse_state_v1', JSON.stringify(appState));
}

// UI Controller Class
class KinPulseApp {
  constructor() {
    this.initElements();
    this.bindEvents();
    this.render();
  }

  initElements() {
    this.dom = {
      appContainer: document.getElementById('app-container'),
      memberBar: document.getElementById('member-selector-bar'),
      tabNav: document.getElementById('tab-navigation'),
      mainContent: document.getElementById('main-tab-content'),
      sosButton: document.getElementById('global-sos-btn'),
      sosModal: document.getElementById('sos-modal'),
      videoModal: document.getElementById('video-modal'),
      toastContainer: document.getElementById('toast-container'),
      modeToggleFridge: document.getElementById('toggle-fridge-mode'),
      modeToggleElder: document.getElementById('toggle-elder-mode')
    };
  }

  bindEvents() {
    // SOS Beacon Trigger
    if (this.dom.sosButton) {
      this.dom.sosButton.addEventListener('click', () => this.triggerSOSModal());
    }

    // Fridge & Elder mode toggles
    if (this.dom.modeToggleFridge) {
      this.dom.modeToggleFridge.addEventListener('click', () => {
        appState.fridgeMode = !appState.fridgeMode;
        saveState();
        this.render();
        this.showToast(appState.fridgeMode ? '❄️ Smart Fridge / Kitchen Hub Mode Enabled' : '☀️ Standard Ambient Mode Enabled');
      });
    }

    if (this.dom.modeToggleElder) {
      this.dom.modeToggleElder.addEventListener('click', () => {
        appState.elderMode = !appState.elderMode;
        if (appState.elderMode) {
          appState.activeMemberId = 'helen';
          appState.activeTab = 'care';
        }
        saveState();
        this.render();
        this.showToast(appState.elderMode ? '👵 KinElder High-Contrast View Activated' : '📱 Standard View Activated');
      });
    }
  }

  setActiveMember(memberId) {
    appState.activeMemberId = memberId;
    saveState();
    this.render();
    const member = appState.members.find(m => m.id === memberId);
    this.showToast(`Switched perspective to ${member.name} (${member.role})`);
  }

  setActiveTab(tabKey) {
    appState.activeTab = tabKey;
    saveState();
    this.render();
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl border text-sm font-semibold transition-all duration-300 transform translate-y-4 opacity-0 ${
      type === 'emergency' 
        ? 'bg-rose-600 text-white border-rose-700' 
        : 'bg-slate-900 text-white border-slate-800'
    }`;
    toast.innerHTML = `
      <span class="w-2 h-2 rounded-full ${type === 'emergency' ? 'bg-white animate-ping' : 'bg-rose-400'}"></span>
      <span>${message}</span>
    `;

    this.dom.toastContainer.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  render() {
    // Mode classes
    if (appState.fridgeMode) {
      document.body.classList.add('fridge-mode');
    } else {
      document.body.classList.remove('fridge-mode');
    }

    if (appState.elderMode) {
      document.body.classList.add('elder-mode');
    } else {
      document.body.classList.remove('elder-mode');
    }

    this.renderMemberBar();
    this.renderNavigation();
    this.renderActiveTabContent();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  renderMemberBar() {
    const activeMember = appState.members.find(m => m.id === appState.activeMemberId) || appState.members[0];
    
    this.dom.memberBar.innerHTML = `
      <div class="flex items-center justify-between gap-4 flex-wrap w-full">
        <!-- Family Branding & Active User -->
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/25">
            <i data-lucide="heart-handshake" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">KinPulse</h1>
              <span class="px-2 py-0.5 text-xs font-bold uppercase rounded-full bg-rose-100 text-rose-700 tracking-wider">Vance Family</span>
            </div>
            <p class="text-xs font-medium text-slate-500">Currently viewing as <span class="font-bold text-slate-800">${activeMember.name}</span></p>
          </div>
        </div>

        <!-- Family Member Avatar Switcher -->
        <div class="flex items-center gap-2 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80 shadow-inner overflow-x-auto max-w-full">
          ${appState.members.map(member => {
            const isActive = member.id === appState.activeMemberId;
            return `
              <button 
                onclick="window.app.setActiveMember('${member.id}')"
                class="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-white text-rose-600 shadow-md ring-2 ring-rose-500/40 scale-105' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }"
                title="${member.name} (${member.role})">
                <span class="text-base">${member.avatar}</span>
                <span class="hidden sm:inline">${member.name.split(' ')[0]}</span>
                ${member.battery < 20 ? `<span class="w-2 h-2 rounded-full bg-red-500 animate-ping" title="Battery ${member.battery}%"></span>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <!-- Action Controls -->
        <div class="flex items-center gap-2">
          <a 
            href="./kinpulse-v2.4.apk"
            download="kinpulse-v2.4.apk"
            class="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
            title="Download Native Android APK">
            <i data-lucide="smartphone" class="w-4 h-4 text-white"></i>
            <span>Get APK</span>
          </a>

          <button 
            id="toggle-elder-mode-btn"
            onclick="window.app.toggleElderMode()"
            class="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              appState.elderMode 
                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' 
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }">
            <i data-lucide="glasses" class="w-4 h-4 text-amber-600"></i>
            <span>${appState.elderMode ? 'Elder Mode: ON' : 'Elder Mode'}</span>
          </button>

          <button 
            onclick="window.app.toggleFridgeMode()"
            class="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              appState.fridgeMode 
                ? 'bg-slate-800 text-white shadow-lg' 
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }">
            <i data-lucide="layout-grid" class="w-4 h-4 text-blue-500"></i>
            <span>${appState.fridgeMode ? 'Fridge Hub' : 'Wall Display'}</span>
          </button>

          <button 
            onclick="window.app.triggerSOSModal()"
            class="px-4 py-2 rounded-xl text-xs font-extrabold uppercase bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-600/30 flex items-center gap-2 animate-pulse-glow cursor-pointer">
            <i data-lucide="shield-alert" class="w-4 h-4 text-white"></i>
            <span>1-Tap SOS</span>
          </button>
        </div>
      </div>
    `;
  }

  toggleElderMode() {
    appState.elderMode = !appState.elderMode;
    if (appState.elderMode) {
      appState.activeMemberId = 'helen';
      appState.activeTab = 'care';
    }
    saveState();
    this.render();
    this.showToast(appState.elderMode ? '👵 KinElder High-Contrast View Activated' : 'Standard View Restored');
  }

  toggleFridgeMode() {
    appState.fridgeMode = !appState.fridgeMode;
    saveState();
    this.render();
    this.showToast(appState.fridgeMode ? '❄️ Smart Refrigerator Display Mode Activated' : 'Standard Responsive View Restored');
  }

  renderNavigation() {
    const tabs = [
      { id: 'hearth', label: 'Hearth (Home)', icon: 'home', badge: null },
      { id: 'chat', label: 'KinChat', icon: 'message-circle', badge: '3' },
      { id: 'calendar', label: 'KinCal', icon: 'calendar', badge: 'Today' },
      { id: 'tasks', label: 'Tasks & Chores', icon: 'check-square', badge: '+120 XP' },
      { id: 'guard', label: 'KinGuard (SafeZone)', icon: 'shield', badge: 'Live' },
      { id: 'vault', label: 'KinVault', icon: 'book-heart', badge: 'New Story' },
      { id: 'care', label: 'KinCare (Senior/Med)', icon: 'heart-pulse', badge: 'Med 8PM' }
    ];

    this.dom.tabNav.innerHTML = `
      <div class="flex items-center gap-1.5 overflow-x-auto py-2 px-1 border-b border-slate-200">
        ${tabs.map(tab => {
          const isActive = appState.activeTab === tab.id;
          return `
            <button 
              onclick="window.app.setActiveTab('${tab.id}')"
              class="flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer ${
                isActive 
                  ? 'bg-rose-50 text-rose-600 border border-rose-200 shadow-sm font-extrabold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
              }">
              <i data-lucide="${tab.icon}" class="w-4 h-4 ${isActive ? 'text-rose-600' : 'text-slate-500'}"></i>
              <span>${tab.label}</span>
              ${tab.badge ? `
                <span class="text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                  isActive ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'
                }">
                  ${tab.badge}
                </span>
              ` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  renderActiveTabContent() {
    switch (appState.activeTab) {
      case 'hearth':
        this.renderHearthTab();
        break;
      case 'chat':
        this.renderChatTab();
        break;
      case 'calendar':
        this.renderCalendarTab();
        break;
      case 'tasks':
        this.renderTasksTab();
        break;
      case 'guard':
        this.renderGuardTab();
        break;
      case 'vault':
        this.renderVaultTab();
        break;
      case 'care':
        this.renderCareTab();
        break;
      default:
        this.renderHearthTab();
    }
  }

  /* =========================================================================
   * TAB 1: HEARTH (DASHBOARD)
   * ========================================================================= */
  renderHearthTab() {
    const activeMember = appState.members.find(m => m.id === appState.activeMemberId);
    const todayEvents = appState.calendarEvents.slice(0, 3);
    const pendingChores = appState.chores.filter(c => !c.completed).slice(0, 3);

    this.dom.mainContent.innerHTML = `
      <div class="space-y-6">
        <!-- Top Hero Greeting & Weather -->
        <div class="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden bg-gradient-to-r from-rose-500 via-rose-600 to-indigo-700 text-white shadow-xl shadow-rose-500/15">
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div class="flex items-center gap-2 text-rose-100 text-xs font-bold uppercase tracking-wider mb-2">
                <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                Friday, August 21, 2026 • Family Live Pulse
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Good afternoon, ${activeMember.name.split(' ')[0]}! 🌟
              </h2>
              <p class="text-rose-100 text-sm mt-1 max-w-xl">
                All 5 family members are checked into their safe zones. Grandma has fresh cinnamon rolls waiting at home!
              </p>
            </div>

            <!-- Weather & Home Climate Pill -->
            <div class="flex items-center gap-4 bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20">
              <div class="text-3xl">⛅</div>
              <div>
                <div class="text-lg font-extrabold leading-none">74°F • Mild & Sunny</div>
                <div class="text-xs text-rose-100 mt-1">Living Room: 71°F • Nest Thermostat</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Family Mood Wheel & Quick Status -->
        <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <i data-lucide="smile" class="w-5 h-5 text-amber-500"></i>
                Family Mood Pulse & Battery Telemetry
              </h3>
              <p class="text-xs text-slate-500">Tap your mood to broadcast your vibe to the family</p>
            </div>
            <div class="flex gap-1">
              ${['⚡ Energized', '😊 Happy', '☕ Busy', '😴 Sleepy', '🎉 Hyped'].map(mood => `
                <button 
                  onclick="window.app.updateMemberMood('${mood}')"
                  class="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-100 hover:bg-rose-100 hover:text-rose-700 transition cursor-pointer">
                  ${mood}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            ${appState.members.map(member => `
              <div class="p-3.5 rounded-2xl border transition-all ${
                member.id === appState.activeMemberId ? 'bg-rose-50/70 border-rose-300 ring-2 ring-rose-400/30' : 'bg-slate-50 border-slate-200'
              }">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-2xl">${member.avatar}</span>
                  <div class="flex items-center gap-1 text-[11px] font-bold ${
                    member.battery < 20 ? 'text-rose-600 animate-pulse' : 'text-slate-500'
                  }">
                    <i data-lucide="battery" class="w-3.5 h-3.5"></i>
                    ${member.battery}%
                  </div>
                </div>
                <div class="font-extrabold text-sm text-slate-900 truncate">${member.name.split(' ')[0]}</div>
                <div class="text-[11px] font-semibold text-rose-600 truncate mt-0.5">${member.mood}</div>
                <div class="text-[10px] text-slate-500 truncate mt-1 flex items-center gap-1">
                  <i data-lucide="map-pin" class="w-3 h-3 text-slate-400"></i>
                  ${member.status}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Two Column Content: Pinned Bulletin & Dinner Poll -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Pinned Announcement -->
          <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 flex items-center gap-1.5">
                  <i data-lucide="pin" class="w-3.5 h-3.5"></i> Pinned Family Bulletin
                </span>
                <span class="text-xs font-bold text-slate-400">Posted by Sarah</span>
              </div>
              <h4 class="text-lg font-extrabold text-slate-900">${appState.announcement.title}</h4>
              <div class="text-xs font-bold text-rose-600 mb-2">${appState.announcement.date}</div>
              <p class="text-sm text-slate-600 leading-relaxed">${appState.announcement.text}</p>
            </div>
            <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs text-slate-400">All 5 members acknowledged</span>
              <button 
                onclick="window.app.setActiveTab('chat')"
                class="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer">
                Discuss in Chat <i data-lucide="chevron-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <!-- Dinner Poll Widget -->
          <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between mb-3">
              <h4 class="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <i data-lucide="utensils" class="w-4 h-4 text-emerald-600"></i>
                Tonight's Family Dinner Poll
              </h4>
              <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">Voting Open</span>
            </div>
            <p class="text-xs text-slate-500 mb-3">${appState.dinnerPoll.question}</p>
            <div class="space-y-2.5">
              ${appState.dinnerPoll.options.map(opt => {
                const totalVotes = appState.dinnerPoll.options.reduce((sum, o) => sum + o.votes, 0);
                const percent = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                const isSelected = appState.dinnerPoll.userVoted === opt.id;
                return `
                  <div 
                    onclick="window.app.voteDinnerOption('${opt.id}')"
                    class="p-3 rounded-2xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20' 
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                    }">
                    <div class="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <div class="flex items-center gap-2">
                        <span class="w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}">
                          ${isSelected ? '✓' : ''}
                        </span>
                        <span>${opt.title}</span>
                      </div>
                      <span class="text-emerald-700">${opt.votes} votes (${percent}%)</span>
                    </div>
                    <div class="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div class="bg-emerald-500 h-1.5 rounded-full transition-all duration-500" style="width: ${percent}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Bottom Grid: Quick Schedule & Chores Pending -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Today's Schedule -->
          <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <i data-lucide="calendar" class="w-4 h-4 text-blue-600"></i>
                Today's Timeline
              </h4>
              <button onclick="window.app.setActiveTab('calendar')" class="text-xs font-bold text-blue-600 hover:underline cursor-pointer">View Calendar</button>
            </div>
            <div class="space-y-3">
              ${todayEvents.map(event => `
                <div class="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <div class="w-2.5 h-10 rounded-full bg-${event.color}-500 flex-shrink-0 mt-0.5"></div>
                  <div class="flex-1 min-w-0">
                    <div class="text-xs font-extrabold text-slate-900 truncate">${event.title}</div>
                    <div class="text-[11px] font-semibold text-slate-500 mt-0.5">${event.time} • ${event.location}</div>
                    <div class="text-[10px] text-slate-400 mt-1">Ride Coordinator: <span class="font-bold text-slate-700">${event.rideAssigned}</span></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Pending Chores -->
          <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <i data-lucide="award" class="w-4 h-4 text-amber-500"></i>
                Chores XP Leaderboard & Urgent Tasks
              </h4>
              <button onclick="window.app.setActiveTab('tasks')" class="text-xs font-bold text-amber-600 hover:underline cursor-pointer">Earn XP</button>
            </div>
            <div class="space-y-3">
              ${pendingChores.map(chore => {
                const assigned = appState.members.find(m => m.id === chore.assignedTo);
                return `
                  <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200">
                    <div class="flex items-center gap-3">
                      <span class="text-xl">${chore.icon}</span>
                      <div>
                        <div class="text-xs font-extrabold text-slate-900">${chore.title}</div>
                        <div class="text-[11px] text-slate-500">Assigned to: <span class="font-bold text-slate-700">${assigned ? assigned.name.split(' ')[0] : 'Anyone'}</span></div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-black text-amber-600 bg-amber-100 px-2.5 py-1 rounded-full">+${chore.xp} XP</span>
                      <button 
                        onclick="window.app.completeChore(${chore.id})"
                        class="px-3 py-1 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 transition cursor-pointer">
                        Done ✓
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  updateMemberMood(mood) {
    const member = appState.members.find(m => m.id === appState.activeMemberId);
    if (member) {
      member.mood = mood;
      saveState();
      this.render();
      this.showToast(`Updated ${member.name.split(' ')[0]}'s mood to ${mood}`);
    }
  }

  voteDinnerOption(optionId) {
    appState.dinnerPoll.userVoted = optionId;
    appState.dinnerPoll.options.forEach(opt => {
      if (opt.id === optionId) {
        opt.votes += 1;
      }
    });
    saveState();
    this.render();
    this.showToast('Voted for dinner tonight! 🍽️');
  }

  /* =========================================================================
   * TAB 2: KINCHAT (FAMILY MESSENGER)
   * ========================================================================= */
  renderChatTab() {
    const currentChannel = appState.chatChannels[appState.activeChannel];
    const channelKeys = Object.keys(appState.chatChannels);

    this.dom.mainContent.innerHTML = `
      <div class="glass-panel rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[620px]">
        <!-- Left Channel Sidebar -->
        <div class="md:col-span-4 border-r border-slate-200 p-4 bg-slate-50/50 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-500">Family Circles</h3>
              <button 
                onclick="window.app.triggerVideoCall()"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1.5 shadow-md shadow-indigo-600/20 cursor-pointer">
                <i data-lucide="video" class="w-3.5 h-3.5"></i> Video Call
              </button>
            </div>

            <div class="space-y-1.5">
              ${channelKeys.map(key => {
                const chan = appState.chatChannels[key];
                const isActive = appState.activeChannel === key;
                return `
                  <button 
                    onclick="window.app.switchChatChannel('${key}')"
                    class="w-full text-left p-3 rounded-2xl transition-all cursor-pointer flex items-center justify-between ${
                      isActive 
                        ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/20' 
                        : 'hover:bg-slate-200/70 text-slate-700 font-semibold'
                    }">
                    <div class="truncate">
                      <div class="text-xs truncate">${chan.name}</div>
                      <div class="text-[10px] truncate ${isActive ? 'text-rose-100' : 'text-slate-400'}">${chan.description}</div>
                    </div>
                    <span class="text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}">
                      ${chan.messages.length}
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Bottom Voice Transcribe Notice for Elders -->
          <div class="mt-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80">
            <div class="flex items-center gap-2 text-amber-800 text-xs font-extrabold mb-1">
              <i data-lucide="mic" class="w-4 h-4 text-amber-600"></i> Elder Smart Assist Active
            </div>
            <p class="text-[11px] text-amber-700 leading-snug">
              Voice messages are automatically transcribed into large text for Grandma Helen.
            </p>
          </div>
        </div>

        <!-- Right Active Chat Thread -->
        <div class="md:col-span-8 flex flex-col justify-between bg-white h-[620px]">
          <!-- Channel Header -->
          <div class="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
            <div>
              <h4 class="text-sm font-extrabold text-slate-900">${currentChannel.name}</h4>
              <p class="text-xs text-slate-500">${currentChannel.description}</p>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="window.app.triggerAudioWaveform()" class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer" title="Simulate Voice Clip">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
              <button onclick="window.app.triggerVideoCall()" class="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer" title="Call Family">
                <i data-lucide="phone-call" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <!-- Messages Scrollable List -->
          <div id="chat-messages-container" class="flex-1 overflow-y-auto p-4 space-y-4">
            ${currentChannel.messages.map(msg => {
              const senderObj = appState.members.find(m => m.id === msg.sender) || { avatar: '👤', name: msg.name };
              const isCurrentUser = msg.sender === appState.activeMemberId;
              return `
                <div class="flex items-start gap-3 ${isCurrentUser ? 'flex-row-reverse' : ''}">
                  <div class="w-9 h-9 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-lg flex-shrink-0 shadow-sm">
                    ${senderObj.avatar}
                  </div>
                  <div class="max-w-[78%]">
                    <div class="flex items-center gap-2 mb-1 ${isCurrentUser ? 'justify-end' : ''}">
                      <span class="text-xs font-bold text-slate-800">${senderObj.name}</span>
                      <span class="text-[10px] text-slate-400">${msg.time}</span>
                    </div>
                    <div class="p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                      isCurrentUser 
                        ? 'bg-rose-600 text-white rounded-tr-none' 
                        : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/80'
                    }">
                      ${msg.type === 'voice' ? `
                        <div class="space-y-2">
                          <div class="flex items-center gap-3">
                            <button onclick="window.app.playMockAudio()" class="w-8 h-8 rounded-full bg-white text-rose-600 flex items-center justify-center font-bold shadow-md cursor-pointer">
                              ▶
                            </button>
                            <div class="flex items-center gap-1">
                              <span class="wave-bar"></span>
                              <span class="wave-bar"></span>
                              <span class="wave-bar"></span>
                              <span class="wave-bar"></span>
                              <span class="wave-bar"></span>
                            </div>
                            <span class="text-xs font-mono font-bold ${isCurrentUser ? 'text-rose-100' : 'text-slate-600'}">${msg.duration}</span>
                          </div>
                          <div class="p-2 rounded-xl bg-white/10 text-[11px] italic border border-white/20">
                            <strong>📝 Auto-Transcript:</strong> "${msg.transcript}"
                          </div>
                        </div>
                      ` : `
                        <span>${msg.text}</span>
                      `}
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Message Composer Input -->
          <div class="p-4 border-t border-slate-200 bg-slate-50/50">
            <form onsubmit="window.app.sendMessage(event)" class="flex items-center gap-2">
              <button 
                type="button"
                onclick="window.app.sendMockVoiceNote()"
                class="p-2.5 rounded-2xl bg-slate-200 hover:bg-rose-100 hover:text-rose-600 text-slate-600 transition cursor-pointer"
                title="Send Voice Note">
                <i data-lucide="mic" class="w-5 h-5"></i>
              </button>
              <input 
                id="chat-input-box"
                type="text" 
                placeholder="Message ${currentChannel.name}... (Press Enter to send)"
                class="flex-1 px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white text-xs sm:text-sm font-medium"
                required
              />
              <button 
                type="submit"
                class="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-rose-600/30 cursor-pointer">
                <span>Send</span>
                <i data-lucide="send" class="w-4 h-4"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    `;

    // Auto-scroll chat container to bottom
    const container = document.getElementById('chat-messages-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  switchChatChannel(channelKey) {
    appState.activeChannel = channelKey;
    saveState();
    this.render();
  }

  sendMessage(e) {
    e.preventDefault();
    const input = document.getElementById('chat-input-box');
    if (!input || !input.value.trim()) return;

    const currentMember = appState.members.find(m => m.id === appState.activeMemberId);
    const channel = appState.chatChannels[appState.activeChannel];

    const newMsg = {
      id: Date.now(),
      sender: currentMember.id,
      name: currentMember.name,
      text: input.value.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    channel.messages.push(newMsg);
    input.value = '';
    saveState();
    this.render();

    // Auto-simulate intelligent response from another family member
    setTimeout(() => {
      this.simulateFamilyReply(newMsg.text);
    }, 1200);
  }

  simulateFamilyReply(userText) {
    const channel = appState.chatChannels[appState.activeChannel];
    let replySender = 'david';
    let replyText = 'Roger that! Synced to my schedule.';

    if (userText.toLowerCase().includes('ride') || userText.toLowerCase().includes('soccer') || userText.toLowerCase().includes('pick')) {
      replySender = 'david';
      replyText = 'I am leaving the office in 15 minutes to pick you up on time! 🚗';
    } else if (userText.toLowerCase().includes('cinnamon') || userText.toLowerCase().includes('food') || userText.toLowerCase().includes('dinner')) {
      replySender = 'helen';
      replyText = 'Grandma made extra honey icing for you, darling! ❤️';
    } else if (userText.toLowerCase().includes('chore') || userText.toLowerCase().includes('xp')) {
      replySender = 'maya';
      replyText = 'Check the task board, I just completed walking Buddy! 🐕';
    } else {
      replySender = appState.activeMemberId === 'sarah' ? 'david' : 'sarah';
      replyText = 'Got it! Love you all! ❤️';
    }

    const respondent = appState.members.find(m => m.id === replySender);
    channel.messages.push({
      id: Date.now(),
      sender: replySender,
      name: respondent.name,
      text: replyText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    });

    saveState();
    this.render();
    this.showToast(`New message from ${respondent.name.split(' ')[0]}`);
  }

  sendMockVoiceNote() {
    const currentMember = appState.members.find(m => m.id === appState.activeMemberId);
    const channel = appState.chatChannels[appState.activeChannel];

    channel.messages.push({
      id: Date.now(),
      sender: currentMember.id,
      name: currentMember.name,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'voice',
      duration: '0:18',
      transcript: "Hey everyone! Don't forget to grab the groceries on the shared list on your way back home."
    });

    saveState();
    this.render();
    this.showToast('Voice note recorded & auto-transcribed! 🎙️');
  }

  playMockAudio() {
    this.showToast('Playing voice audio message with sound wave...');
  }

  triggerVideoCall() {
    this.dom.videoModal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  closeVideoCall() {
    this.dom.videoModal.classList.add('hidden');
  }

  /* =========================================================================
   * TAB 3: KINCAL (UNIFIED CALENDAR & EVENTS)
   * ========================================================================= */
  renderCalendarTab() {
    this.dom.mainContent.innerHTML = `
      <div class="space-y-6">
        <!-- Calendar Header Controls -->
        <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-xl font-extrabold text-slate-900">KinCal Synchronizer</h3>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-800">August 2026</span>
            </div>
            <p class="text-xs text-slate-500 mt-1">Multi-generational synchronized schedule with automatic ride logistics</p>
          </div>

          <div class="flex items-center gap-3">
            <button 
              onclick="window.app.openAddEventModal()"
              class="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-rose-600/25 cursor-pointer">
              <i data-lucide="plus" class="w-4 h-4"></i> Add Family Event
            </button>
            <button 
              onclick="window.app.exportCalendar()"
              class="px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 border border-slate-200 cursor-pointer">
              <i data-lucide="download" class="w-4 h-4"></i> Sync to Apple / Google
            </button>
          </div>
        </div>

        <!-- Events Grid & Schedule View -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${appState.calendarEvents.map(evt => {
            const member = appState.members.find(m => m.id === evt.member) || appState.members[0];
            return `
              <div class="glass-panel p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm glass-card-hover flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-3">
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-${evt.color}-100 text-${evt.color}-700">
                      ${evt.category}
                    </span>
                    <div class="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                      <span>${member.avatar}</span>
                      <span>${member.name.split(' ')[0]}</span>
                    </div>
                  </div>
                  <h4 class="text-base font-extrabold text-slate-900 leading-snug mb-2">${evt.title}</h4>
                  <div class="space-y-1.5 text-xs text-slate-600">
                    <div class="flex items-center gap-2 font-medium">
                      <i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i>
                      <span>${evt.time}</span>
                    </div>
                    <div class="flex items-center gap-2 font-medium">
                      <i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-400"></i>
                      <span>${evt.location}</span>
                    </div>
                  </div>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div class="text-[11px] font-bold text-slate-500">
                    Ride: <span class="text-rose-600 font-extrabold">${evt.rideAssigned}</span>
                  </div>
                  <button 
                    onclick="window.app.deleteEvent(${evt.id})"
                    class="text-xs text-slate-400 hover:text-rose-600 font-semibold cursor-pointer">
                    Remove
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  openAddEventModal() {
    const title = prompt('Enter Event Title (e.g. Liam Piano Lesson):', 'Family Dinner at Park');
    if (!title) return;
    const time = prompt('Enter Time (e.g. 05:00 PM - 06:30 PM):', '06:00 PM - 07:30 PM');
    const location = prompt('Enter Location:', 'Grandma’s Garden');

    const newEvt = {
      id: Date.now(),
      title: title,
      date: '2026-08-22',
      time: time || '06:00 PM',
      location: location || 'Home',
      member: appState.activeMemberId,
      rideAssigned: 'David (Dad)',
      color: 'rose',
      category: 'Family'
    };

    appState.calendarEvents.push(newEvt);
    saveState();
    this.render();
    this.showToast('New event scheduled on KinCal! 📅');
  }

  deleteEvent(id) {
    appState.calendarEvents = appState.calendarEvents.filter(e => e.id !== id);
    saveState();
    this.render();
    this.showToast('Event removed.');
  }

  exportCalendar() {
    this.showToast('Synchronized with Google Calendar & Apple iCal via CalDAV protocol.');
  }

  /* =========================================================================
   * TAB 4: KINTASKS & PANTRY (GROCERIES & GAMIFIED CHORES)
   * ========================================================================= */
  renderTasksTab() {
    this.dom.mainContent.innerHTML = `
      <div class="space-y-6">
        <!-- Chores Level Progression & XP Bar -->
        <div class="glass-panel p-6 rounded-3xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xl shadow-amber-500/20">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="text-xs font-extrabold uppercase tracking-wider text-amber-100">KinPulse Chore Academy</div>
              <h3 class="text-2xl font-black mt-1">Gamified Chores & Family Rewards</h3>
              <p class="text-xs text-amber-100 max-w-lg mt-0.5">Kids and teens earn XP by completing household chores, redeemable for screen time, movie choices, and allowance!</p>
            </div>
            <div class="flex items-center gap-3">
              <button 
                onclick="window.app.openRewardModal()"
                class="px-4 py-2.5 rounded-2xl bg-white text-amber-700 hover:bg-amber-50 font-black text-xs shadow-lg cursor-pointer flex items-center gap-2">
                <i data-lucide="gift" class="w-4 h-4 text-amber-600"></i> Redeem Rewards Store
              </button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Left Column: Gamified Chores Board -->
          <div class="lg:col-span-7 glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h4 class="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <i data-lucide="award" class="w-5 h-5 text-amber-500"></i>
                  Active Family Chore Board
                </h4>
                <p class="text-xs text-slate-500">Tap Done to claim XP points</p>
              </div>
              <button 
                onclick="window.app.addNewChorePrompt()"
                class="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 font-bold text-xs hover:bg-amber-200 cursor-pointer">
                + Add Chore
              </button>
            </div>

            <div class="space-y-3">
              ${appState.chores.map(chore => {
                const assigned = appState.members.find(m => m.id === chore.assignedTo);
                return `
                  <div class="p-4 rounded-2xl border transition-all ${
                    chore.completed ? 'bg-emerald-50/60 border-emerald-200 opacity-80' : 'bg-slate-50 border-slate-200'
                  }">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-3">
                        <span class="text-2xl">${chore.icon}</span>
                        <div>
                          <div class="text-xs sm:text-sm font-extrabold ${chore.completed ? 'line-through text-slate-500' : 'text-slate-900'}">
                            ${chore.title}
                          </div>
                          <div class="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                            <span>Assigned: <strong>${assigned ? assigned.name.split(' ')[0] : 'Everyone'}</strong></span>
                            <span>🔥 Streak: <strong>${chore.streak} days</strong></span>
                          </div>
                        </div>
                      </div>

                      <div class="flex items-center gap-3">
                        <span class="text-xs font-black text-amber-600 bg-amber-100 px-3 py-1 rounded-full">+${chore.xp} XP</span>
                        <button 
                          onclick="window.app.toggleChoreStatus(${chore.id})"
                          class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                            chore.completed 
                              ? 'bg-emerald-600 text-white' 
                              : 'bg-slate-900 text-white hover:bg-rose-600'
                          }">
                          ${chore.completed ? 'Completed ✓' : 'Mark Done'}
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Right Column: Smart Aisle-Organized Grocery List -->
          <div class="lg:col-span-5 glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h4 class="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <i data-lucide="shopping-cart" class="w-5 h-5 text-emerald-600"></i>
                    Shared Smart Pantry & Groceries
                  </h4>
                  <p class="text-xs text-slate-500">Live sync across all phones in the supermarket</p>
                </div>
              </div>

              <!-- Grocery Add Input -->
              <div class="flex items-center gap-2 mb-4">
                <input 
                  id="grocery-input"
                  type="text" 
                  placeholder="Add item (e.g. Greek Yogurt, Eggs)..."
                  class="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button 
                  onclick="window.app.addGroceryItem()"
                  class="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 cursor-pointer">
                  Add
                </button>
              </div>

              <!-- Grocery Items List -->
              <div class="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                ${appState.groceries.map(item => `
                  <div class="flex items-center justify-between p-2.5 rounded-xl border ${
                    item.completed ? 'bg-slate-100/70 border-slate-200 opacity-60' : 'bg-slate-50 border-slate-200'
                  }">
                    <label class="flex items-center gap-2.5 text-xs font-semibold cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        ${item.completed ? 'checked' : ''} 
                        onchange="window.app.toggleGrocery(${item.id})"
                        class="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span class="${item.completed ? 'line-through text-slate-400' : 'text-slate-800'}">${item.name}</span>
                    </label>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">${item.category}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs text-slate-500">${appState.groceries.filter(g => g.completed).length} of ${appState.groceries.length} purchased</span>
              <button 
                onclick="window.app.clearCompletedGroceries()"
                class="text-xs font-bold text-rose-600 hover:underline cursor-pointer">
                Clear Completed
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  toggleChoreStatus(choreId) {
    const chore = appState.chores.find(c => c.id === choreId);
    if (!chore) return;
    chore.completed = !chore.completed;
    if (chore.completed) {
      const assigned = appState.members.find(m => m.id === chore.assignedTo) || appState.members[0];
      assigned.xp += chore.xp;
      chore.streak += 1;
      this.showToast(`🎉 Awesome! ${assigned.name.split(' ')[0]} earned +${chore.xp} XP! Total XP: ${assigned.xp}`);
    }
    saveState();
    this.render();
  }

  completeChore(choreId) {
    this.toggleChoreStatus(choreId);
  }

  addNewChorePrompt() {
    const title = prompt('Chore Name (e.g. Vacuum Living Room):');
    if (!title) return;
    const xp = parseInt(prompt('XP Value (e.g. 50):', '50')) || 50;

    appState.chores.push({
      id: Date.now(),
      title: title,
      assignedTo: appState.activeMemberId,
      xp: xp,
      streak: 1,
      completed: false,
      icon: '🧹',
      priority: 'Medium'
    });

    saveState();
    this.render();
    this.showToast('New chore added to the board!');
  }

  addGroceryItem() {
    const input = document.getElementById('grocery-input');
    if (!input || !input.value.trim()) return;

    appState.groceries.unshift({
      id: Date.now(),
      name: input.value.trim(),
      category: 'Pantry',
      completed: false,
      addedBy: appState.members.find(m => m.id === appState.activeMemberId).name.split(' ')[0]
    });

    input.value = '';
    saveState();
    this.render();
    this.showToast('Item added to grocery list!');
  }

  toggleGrocery(id) {
    const item = appState.groceries.find(g => g.id === id);
    if (item) {
      item.completed = !item.completed;
      saveState();
      this.render();
    }
  }

  clearCompletedGroceries() {
    appState.groceries = appState.groceries.filter(g => !g.completed);
    saveState();
    this.render();
    this.showToast('Cleared purchased items.');
  }

  openRewardModal() {
    alert(`🎁 KinPulse Reward Store:\n\n• 200 XP: 1 Extra Hour Screen/Gaming Time\n• 350 XP: Pick Family Movie & Popcorn Flavor\n• 500 XP: $15 Allowance Bonus\n• 800 XP: Choose Weekend Dinner Takeout\n\nCurrent active XP for ${appState.activeMemberId}: ${appState.members.find(m => m.id === appState.activeMemberId).xp} XP!`);
  }

  /* =========================================================================
   * TAB 5: KINGUARD (SAFEZONES & EMERGENCY SOS BEACON)
   * ========================================================================= */
  renderGuardTab() {
    this.dom.mainContent.innerHTML = `
      <div class="space-y-6">
        <!-- SafeZone Map Simulation View -->
        <div class="glass-panel p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                <h3 class="text-lg font-extrabold text-slate-900">KinGuard Real-Time SafeZones</h3>
              </div>
              <p class="text-xs text-slate-500 mt-0.5">Privacy-first geofenced status updates. Zero commercial location tracking.</p>
            </div>
            <button 
              onclick="window.app.triggerSOSModal()"
              class="px-5 py-2.5 rounded-2xl bg-rose-600 text-white font-black text-xs hover:bg-rose-700 shadow-lg shadow-rose-600/30 flex items-center gap-2 cursor-pointer animate-pulse-glow">
              <i data-lucide="shield-alert" class="w-4 h-4"></i>
              Test 1-Tap Emergency SOS
            </button>
          </div>

          <!-- Simulated Map Grid -->
          <div class="map-grid h-80 rounded-2xl relative border border-slate-300 overflow-hidden flex items-center justify-center p-4">
            <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-700 shadow-sm">
              📍 Vance Family Coverage Radius: Metro Area (All Safe)
            </div>

            <!-- Member Map Pins -->
            <div class="absolute top-12 left-16 bg-white px-3 py-1.5 rounded-2xl shadow-xl border-2 border-emerald-500 flex items-center gap-2 animate-bounce">
              <span class="text-xl">👵</span>
              <div class="text-left">
                <div class="text-[11px] font-extrabold text-slate-900">Grandma Helen</div>
                <div class="text-[9px] font-bold text-emerald-600">Home Safe (92%)</div>
              </div>
            </div>

            <div class="absolute top-28 right-24 bg-white px-3 py-1.5 rounded-2xl shadow-xl border-2 border-purple-500 flex items-center gap-2">
              <span class="text-xl">👧</span>
              <div class="text-left">
                <div class="text-[11px] font-extrabold text-slate-900">Maya (15)</div>
                <div class="text-[9px] font-bold text-purple-600">Lincoln High (42%)</div>
              </div>
            </div>

            <div class="absolute bottom-12 left-32 bg-white px-3 py-1.5 rounded-2xl shadow-xl border-2 border-blue-500 flex items-center gap-2">
              <span class="text-xl">👨‍🔧</span>
              <div class="text-left">
                <div class="text-[11px] font-extrabold text-slate-900">David (Dad)</div>
                <div class="text-[9px] font-bold text-blue-600">West Tech Park (67%)</div>
              </div>
            </div>

            <div class="absolute bottom-16 right-16 bg-white px-3 py-1.5 rounded-2xl shadow-xl border-2 border-rose-500 flex items-center gap-2">
              <span class="text-xl">👩‍💼</span>
              <div class="text-left">
                <div class="text-[11px] font-extrabold text-slate-900">Sarah (Mom)</div>
                <div class="text-[9px] font-bold text-rose-600">Downtown Civic (84%)</div>
              </div>
            </div>

            <div class="absolute top-40 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-2xl shadow-xl border-2 border-amber-500 flex items-center gap-2">
              <span class="text-xl">👦</span>
              <div class="text-left">
                <div class="text-[11px] font-extrabold text-slate-900">Liam (9)</div>
                <div class="text-[9px] font-bold text-amber-600">Soccer Turf (19% ⚠️)</div>
              </div>
            </div>
          </div>
        </div>

        <!-- SafeZone Geofences List -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${appState.safeZones.map(zone => `
            <div class="glass-panel p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">${zone.status}</span>
                  <i data-lucide="shield-check" class="w-4 h-4 text-emerald-600"></i>
                </div>
                <h4 class="text-sm font-extrabold text-slate-900">${zone.name}</h4>
                <p class="text-xs text-slate-500 mt-0.5">${zone.address}</p>
              </div>

              <div class="mt-3 pt-3 border-t border-slate-100 text-xs font-bold text-slate-700">
                Inside: <span class="text-rose-600">${zone.membersInside.join(', ') || 'None'}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  triggerSOSModal() {
    this.dom.sosModal.classList.remove('hidden');
    let countdown = 5;
    const countSpan = document.getElementById('sos-countdown');
    if (countSpan) countSpan.textContent = countdown;

    if (window.sosInterval) clearInterval(window.sosInterval);
    window.sosInterval = setInterval(() => {
      countdown -= 1;
      if (countSpan) countSpan.textContent = countdown;
      if (countdown <= 0) {
        clearInterval(window.sosInterval);
        this.dispatchSOSAlert();
      }
    }, 1000);
  }

  cancelSOS() {
    if (window.sosInterval) clearInterval(window.sosInterval);
    this.dom.sosModal.classList.add('hidden');
    this.showToast('Emergency SOS cancelled. False alarm verified.');
  }

  dispatchSOSAlert() {
    this.dom.sosModal.classList.add('hidden');
    this.showToast('🚨 SOS DISTRESS BEACON SENT! Live GPS telemetry & Siren dispatched to Sarah, David, and Local Emergency Services!', 'emergency');
  }

  /* =========================================================================
   * TAB 6: KINVAULT (MEMORIES & HEIRLOOM RECIPES)
   * ========================================================================= */
  renderVaultTab() {
    const recipe = appState.heirloomRecipe;

    this.dom.mainContent.innerHTML = `
      <div class="space-y-6">
        <!-- Vault Header -->
        <div class="glass-panel p-6 rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-800 text-white shadow-xl shadow-purple-500/20">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="text-xs font-extrabold uppercase tracking-wider text-purple-200">Generational Heirloom Archive</div>
              <h3 class="text-2xl font-black mt-1">KinVault Living Family Memories</h3>
              <p class="text-xs text-purple-200 max-w-lg mt-0.5">Preserving grandmother recipes, oral history recordings, milestone photos, and sealed digital time capsules.</p>
            </div>
            <button 
              onclick="window.app.addMemoryPrompt()"
              class="px-4 py-2.5 rounded-2xl bg-white text-purple-900 hover:bg-purple-50 font-black text-xs shadow-lg cursor-pointer flex items-center gap-2">
              <i data-lucide="plus-circle" class="w-4 h-4 text-purple-700"></i> Add Photo or Story
            </button>
          </div>
        </div>

        <!-- Featured Heirloom Recipe Section -->
        <div class="glass-panel p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
          <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div class="flex-1">
              <div class="flex items-center gap-2 text-rose-600 text-xs font-extrabold uppercase tracking-wider mb-1">
                <i data-lucide="sparkles" class="w-4 h-4"></i> Heirloom Recipe of the Month
              </div>
              <h4 class="text-2xl font-black text-slate-900">${recipe.title}</h4>
              <div class="flex items-center gap-4 text-xs font-bold text-slate-500 mt-2">
                <span>⏱️ Prep: ${recipe.prepTime}</span>
                <span>🔥 Bake: ${recipe.bakeTime}</span>
                <span>🍴 Serves: ${recipe.servings}</span>
              </div>

              <!-- Secret Tip Box -->
              <div class="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200/80">
                <div class="flex items-center gap-2 text-amber-800 text-xs font-extrabold mb-1">
                  <span>💡 Grandma's Secret Technique</span>
                </div>
                <p class="text-xs text-amber-900 leading-relaxed italic">"${recipe.secretTip}"</p>
              </div>

              <!-- Step by Step Checklist -->
              <div class="mt-6">
                <h5 class="text-sm font-extrabold text-slate-900 mb-3">Baking Steps</h5>
                <div class="space-y-2">
                  ${recipe.steps.map((step, idx) => `
                    <div class="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
                      <span class="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center font-extrabold text-[10px] flex-shrink-0 mt-0.5">
                        ${idx + 1}
                      </span>
                      <span>${step}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Ingredients Card -->
            <div class="lg:w-80 p-5 rounded-3xl bg-slate-50 border border-slate-200">
              <h5 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">Ingredients List</h5>
              <div class="space-y-2 text-xs font-semibold text-slate-800">
                ${recipe.ingredients.map(ing => `
                  <div class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                    <span>${ing}</span>
                  </div>
                `).join('')}
              </div>
              <button 
                onclick="window.app.addRecipeIngredientsToGrocery()"
                class="w-full mt-5 py-2.5 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md">
                <i data-lucide="shopping-cart" class="w-4 h-4"></i> Add All to Grocery List
              </button>
            </div>
          </div>
        </div>

        <!-- Memories Photo Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${appState.memories.map(mem => `
            <div class="glass-panel rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm glass-card-hover flex flex-col justify-between">
              <img src="${mem.image}" alt="${mem.title}" class="w-full h-48 object-cover" />
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div class="text-[11px] font-bold text-rose-600 mb-1">${mem.date}</div>
                  <h4 class="text-sm font-extrabold text-slate-900 leading-snug mb-2">${mem.title}</h4>
                  <p class="text-xs text-slate-600 leading-relaxed">${mem.description}</p>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div class="flex gap-1">
                    ${mem.tags.map(t => `<span class="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">${t}</span>`).join('')}
                  </div>
                  <button 
                    onclick="window.app.likeMemory(${mem.id})"
                    class="flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer">
                    <i data-lucide="heart" class="w-3.5 h-3.5 fill-rose-600"></i> ${mem.likes}
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  addRecipeIngredientsToGrocery() {
    appState.heirloomRecipe.ingredients.forEach((ing, i) => {
      appState.groceries.push({
        id: Date.now() + i,
        name: ing,
        category: 'Bakery & Pantry',
        completed: false,
        addedBy: 'Grandma Recipe'
      });
    });
    saveState();
    this.render();
    this.showToast('Added all Cinnamon Roll ingredients to your grocery list! 🛒');
  }

  likeMemory(id) {
    const mem = appState.memories.find(m => m.id === id);
    if (mem) {
      mem.likes += 1;
      saveState();
      this.render();
      this.showToast(`❤️ Loved "${mem.title}"!`);
    }
  }

  addMemoryPrompt() {
    const title = prompt('Memory Title (e.g. Liam 1st Piano Recital):', 'Backyard Barbecue 2026');
    if (!title) return;
    const desc = prompt('Short description / story:');

    appState.memories.unshift({
      id: Date.now(),
      title: title,
      date: 'August 2026',
      image: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&w=600&q=80',
      description: desc || 'Wonderful family memories captured on KinPulse.',
      tags: ['#Family', '#2026'],
      likes: 1
    });

    saveState();
    this.render();
    this.showToast('New photo memory added to KinVault!');
  }

  /* =========================================================================
   * TAB 7: KINCARE (ELDERLY ACCESSIBLE MODE)
   * ========================================================================= */
  renderCareTab() {
    this.dom.mainContent.innerHTML = `
      <div class="space-y-6">
        <!-- Elder Mode Welcome Banner -->
        <div class="p-6 rounded-3xl bg-amber-500 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="text-xs font-black uppercase tracking-wider text-amber-100">Senior Care & Accessibility Hub</div>
            <h3 class="text-2xl sm:text-3xl font-black mt-1">Hello, Grandma Helen! 🌻</h3>
            <p class="text-sm font-semibold text-amber-100 max-w-lg mt-0.5">Large text, high-contrast buttons, daily medicine checks, and 1-touch calling to Sarah and David.</p>
          </div>
          <button 
            onclick="window.app.triggerVideoCall()"
            class="px-6 py-4 rounded-2xl bg-white text-slate-900 font-black text-sm shadow-xl flex items-center justify-center gap-3 cursor-pointer hover:bg-amber-50">
            <i data-lucide="video" class="w-6 h-6 text-rose-600"></i>
            <span>Call Family Video</span>
          </button>
        </div>

        <!-- Big 1-Touch Caregiver Dial Buttons -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onclick="window.app.showToast('Calling Daughter Sarah (38)... 📞')"
            class="p-6 rounded-3xl bg-rose-600 text-white shadow-lg hover:bg-rose-700 flex items-center justify-between cursor-pointer transition">
            <div class="flex items-center gap-4">
              <span class="text-4xl">👩‍💼</span>
              <div class="text-left">
                <div class="text-lg font-black">Call Sarah (Daughter)</div>
                <div class="text-xs text-rose-100 font-semibold">Primary Care Contact • At Office</div>
              </div>
            </div>
            <i data-lucide="phone" class="w-8 h-8"></i>
          </button>

          <button 
            onclick="window.app.showToast('Calling Son-in-law David (40)... 📞')"
            class="p-6 rounded-3xl bg-blue-600 text-white shadow-lg hover:bg-blue-700 flex items-center justify-between cursor-pointer transition">
            <div class="flex items-center gap-4">
              <span class="text-4xl">👨‍🔧</span>
              <div class="text-left">
                <div class="text-lg font-black">Call David (Son-in-Law)</div>
                <div class="text-xs text-blue-100 font-semibold">Coaching / Logistics • Available</div>
              </div>
            </div>
            <i data-lucide="phone" class="w-8 h-8"></i>
          </button>
        </div>

        <!-- Daily Medication Schedule -->
        <div class="glass-panel p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h4 class="text-lg font-black text-slate-900 flex items-center gap-2">
                <i data-lucide="pill" class="w-6 h-6 text-rose-600"></i>
                Today's Medication Schedule (Grandma Helen)
              </h4>
              <p class="text-xs text-slate-500">Caregivers Sarah and David receive chime notifications when doses are logged</p>
            </div>
          </div>

          <div class="space-y-4">
            ${appState.medications.map(med => `
              <div class="p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                med.status.includes('Taken') ? 'bg-emerald-50/80 border-emerald-300' : 'bg-amber-50/80 border-amber-300'
              }">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
                    med.status.includes('Taken') ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
                  }">
                    💊
                  </div>
                  <div>
                    <div class="text-base font-black text-slate-900">${med.name}</div>
                    <div class="text-xs font-bold text-slate-600 mt-0.5">Schedule: ${med.time}</div>
                  </div>
                </div>

                <button 
                  onclick="window.app.toggleMedication(${med.id})"
                  class="px-5 py-3 rounded-2xl font-black text-xs sm:text-sm cursor-pointer transition ${
                    med.status.includes('Taken') 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-amber-600 text-white hover:bg-amber-700'
                  }">
                  ${med.status.includes('Taken') ? 'Taken ✓ (Logged)' : 'Mark Taken Now 🔔'}
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  toggleMedication(id) {
    const med = appState.medications.find(m => m.id === id);
    if (med) {
      if (med.status.includes('Taken')) {
        med.status = 'Pending 🔔';
      } else {
        med.status = 'Taken ✓';
        this.showToast('✅ Logged medication as taken. Notification sent to Sarah & David.');
      }
      saveState();
      this.render();
    }
  }
}

// Bootstrap Application on Load
window.addEventListener('DOMContentLoaded', () => {
  window.app = new KinPulseApp();
});
