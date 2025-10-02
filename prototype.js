// CleanBid Living Prototype - Navigation System
class CleanBidPrototype {
    constructor() {
        this.currentScreen = 'role_chooser';
        this.userRole = null;
        this.screens = {};
        this.navigationStack = [];
        this.init();
    }

    init() {
        this.loadScreens();
        this.showScreen('role_chooser');
        this.setupEventListeners();
    }

    loadScreens() {
        // Define screen configurations
        this.screens = {
            // Entry point
            'role_chooser': {
                file: 'role_chooser/code.html',
                title: 'Role Selection'
            },
            
            // Customer flow
            'customer_login': {
                file: 'customer_login/code.html',
                title: 'Customer Login'
            },
            'customer_onboarding1': {
                file: 'customer_onboarding1__address/code.html',
                title: 'Customer Address'
            },
            'customer_onboarding_2': {
                file: 'customer_onboarding_2__home_details/code.html',
                title: 'Home Details'
            },
            'customer_onboarding_3': {
                file: 'customer_onboarding_3__service_preferences/code.html',
                title: 'Service Preferences'
            },
            'customer_onboarding_4': {
                file: 'customer_onboarding_4__notifications/code.html',
                title: 'Notifications'
            },
            'customer_home': {
                file: 'customer_home_screen/code.html',
                title: 'Customer Home'
            },
            'post_job_1': {
                file: 'post_job_step_1__details/code.html',
                title: 'Post Job - Details'
            },
            'post_job_2': {
                file: 'post_job_step_2__time_window/code.html',
                title: 'Post Job - Time'
            },
            'post_job_3': {
                file: 'post_job_step_3__location/code.html',
                title: 'Post Job - Location'
            },
            'post_job_4': {
                file: 'post_job_step_4__budget_&_confirm/code.html',
                title: 'Post Job - Budget'
            },
            'job_posted_confirmation': {
                file: 'job_posted_confirmation/code.html',
                title: 'Job Posted'
            },
            'job_detail_with_bids': {
                file: 'job_detail_with_bid_list/code.html',
                title: 'Job Details'
            },
            'accept_bid_confirm': {
                file: 'accept_bid_confirm_(bottom_sheet)/code.html',
                title: 'Accept Bid'
            },
            'in_job_tracking': {
                file: 'in-job_tracking/code.html',
                title: 'Job Tracking'
            },
            'complete_job': {
                file: 'complete_job/code.html',
                title: 'Complete Job'
            },
            'review_tip': {
                file: 'review_&_tip/code.html',
                title: 'Review & Tip'
            },
            'customer_chat': {
                file: 'customer_chat/code.html',
                title: 'Customer Chat'
            },
            'customer_wallet': {
                file: 'customer_wallet/code.html',
                title: 'Customer Wallet'
            },
            'customer_profile': {
                file: 'customer_profile/code.html',
                title: 'Customer Profile'
            },
            'customer_jobs_history': {
                file: 'customer_jobs_history/code.html',
                title: 'Job History'
            },

            // Cleaner flow
            'cleaner_login': {
                file: 'cleaner_login/code.html',
                title: 'Cleaner Login'
            },
            'cleaner_onboarding_1': {
                file: 'cleaner_onboarding_1__profile_basics/code.html',
                title: 'Cleaner Profile'
            },
            'cleaner_onboarding_2': {
                file: 'cleaner_onboarding_2__service_area_&_availability/code.html',
                title: 'Service Area'
            },
            'cleaner_onboarding_3': {
                file: 'cleaner_onboarding_3__equipment_&_verification/code.html',
                title: 'Equipment & Verification'
            },
            'cleaner_job_feed': {
                file: 'cleaner_job_feed/code.html',
                title: 'Job Feed'
            },
            'job_detail_cleaner': {
                file: 'job_detail_(cleaner)/code.html',
                title: 'Job Details'
            },
            'place_bid': {
                file: 'place_bid/code.html',
                title: 'Place Bid'
            },
            'my_bids': {
                file: 'my_bids/code.html',
                title: 'My Bids'
            },
            'bid_detail': {
                file: 'bid_detail/code.html',
                title: 'Bid Details'
            },
            'start_job': {
                file: 'start_job/code.html',
                title: 'Start Job'
            },
            'cleaner_chat': {
                file: 'cleaner_chat/code.html',
                title: 'Cleaner Chat'
            },
            'cleaner_earnings': {
                file: 'cleaner_earnings/code.html',
                title: 'Cleaner Earnings'
            },
            'cleaner_profile': {
                file: 'cleaner_profile/code.html',
                title: 'Cleaner Profile'
            },

            // Common screens
            'empty_state': {
                file: 'empty_state_example/code.html',
                title: 'Empty State'
            },
            'error_state': {
                file: 'error_state_example/code.html',
                title: 'Error State'
            },
            'success_state': {
                file: 'success_state_example/code.html',
                title: 'Success State'
            }
        };
    }

    async showScreen(screenId, options = { isBack: false, replace: false }) {
        if (!this.screens[screenId]) {
            console.error(`Screen ${screenId} not found`);
            return;
        }

        try {
            // Load the screen file directly
            const response = await fetch(this.screens[screenId].file);
            const html = await response.text();
            
            // Create screen container
            const screenContainer = document.createElement('div');
            screenContainer.id = `screen-${screenId}`;
            screenContainer.className = 'screen';
            screenContainer.innerHTML = html;

            // Enhance role chooser buttons if needed
            if (screenId === 'role_chooser') {
                this.enhanceRoleChooser(screenContainer);
            }

            // Ensure back buttons work
            this.enhanceBackButtons(screenContainer);

            // Make job feed items clickable
            if (screenId === 'cleaner_job_feed') {
                this.enhanceJobFeed(screenContainer);
            }

            // Enhance job history tabs
            if (screenId === 'customer_jobs_history') {
                this.enhanceJobHistory(screenContainer);
            }

            // Enhance job feed map toggle
            if (screenId === 'cleaner_job_feed') {
                this.enhanceJobFeedMap(screenContainer);
            }

            // Enhance cleaner job details actions
            if (screenId === 'job_detail_cleaner') {
                this.enhanceCleanerJobDetail(screenContainer);
            }

            // Enhance bottom tab bars
            this.enhanceTabBar(screenContainer);

            // Check if navigation is currently open before replacing screen
            const currentNavPanel = document.getElementById('nav-panel');
            const isNavOpen = currentNavPanel && !currentNavPanel.classList.contains('hidden');

            // Add navigation overlay
            this.addNavigationOverlay(screenContainer, screenId);

            // Replace current screen
            const app = document.getElementById('app');
            app.innerHTML = '';
            app.appendChild(screenContainer);

            // Restore navigation state if it was open
            if (isNavOpen) {
                setTimeout(() => {
                    this.toggleNavigation();
                }, 100);
            }

            // Show screen with animation
            setTimeout(() => {
                screenContainer.classList.add('active', 'fade-in');
            }, 10);

            // Maintain history
            if (!options.isBack && !options.replace && this.currentScreen && this.currentScreen !== screenId) {
                this.navigationStack.push(this.currentScreen);
            }
            this.currentScreen = screenId;
            document.title = `CleanBid - ${this.screens[screenId].title}`;

        } catch (error) {
            console.error(`Error loading screen ${screenId}:`, error);
        }
    }

    enhanceRoleChooser(container) {
        // Try to infer role from the nearest heading text and add data-role attributes
        const buttons = Array.from(container.querySelectorAll('button'))
            .filter(btn => (btn.textContent || '').trim().toLowerCase() === 'continue');

        buttons.forEach((btn) => {
            let role = null;
            // Look upward for a nearby heading containing Customer/Cleaner
            let current = btn.parentElement;
            for (let i = 0; i < 5 && current && !role; i += 1) {
                const heading = current.querySelector('h2, h1');
                const text = heading ? heading.textContent.toLowerCase() : '';
                if (text.includes('customer')) role = 'customer';
                if (text.includes('cleaner')) role = 'cleaner';
                current = current.parentElement;
            }

            // If not found by heading, fall back to position (first = customer, second = cleaner)
            if (!role) {
                const index = buttons.indexOf(btn);
                role = index === 0 ? 'customer' : 'cleaner';
            }

            btn.setAttribute('data-role', role);
        });
    }

    enhanceJobFeed(container) {
        const main = container.querySelector('main');
        if (!main) return;
        // Heuristic: cards with padding p-4 and rounded-lg inside main
        const cards = main.querySelectorAll('.p-4.rounded-lg');
        cards.forEach((card) => {
            card.setAttribute('data-action', 'open-job');
            card.style.cursor = 'pointer';
        });

        // Tag and wire filter chips by content and by index; store references
        this.jobFeedChips = { all: null, today: null, tomorrow: null };
        const candidates = Array.from(container.querySelectorAll('button'));
        candidates.forEach((btn) => {
            const label = (btn.textContent || '').trim().toLowerCase();
            if (label === 'all' || label === 'today' || label === 'tomorrow') {
                btn.dataset.filter = label;
            }
        });
        // Prefer the first row with at least 3 buttons for stable indexing
        const chipRows = Array.from(container.querySelectorAll('.flex.space-x-2'));
        const chipRow = chipRows.find(r => r.querySelectorAll('button').length >= 3) || container;
        const rowButtons = Array.from(chipRow.querySelectorAll('button'));
        if (rowButtons[0]) rowButtons[0].dataset.filter = rowButtons[0].dataset.filter || 'all';
        if (rowButtons[1]) rowButtons[1].dataset.filter = rowButtons[1].dataset.filter || 'today';
        if (rowButtons[2]) rowButtons[2].dataset.filter = rowButtons[2].dataset.filter || 'tomorrow';

        // Save references
        this.jobFeedChips.all = container.querySelector('[data-filter="all"]');
        this.jobFeedChips.today = container.querySelector('[data-filter="today"]');
        this.jobFeedChips.tomorrow = container.querySelector('[data-filter="tomorrow"]');

        // Attach robust handlers: onclick, addEventListener click and keydown
        Object.entries(this.jobFeedChips).forEach(([key, el]) => {
            if (!el) return;
            el.style.cursor = 'pointer';
            const handler = (ev) => {
                if (ev) { ev.preventDefault(); ev.stopPropagation(); }
                this.applyJobFeedFilter(key);
            };
            el.onclick = handler;
            el.addEventListener('click', handler, { passive: false });
            el.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') handler(ev);
            });
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
        });
        // Default state: All
        this.applyJobFeedFilter('all');
    }

    enhanceCleanerJobDetail(container) {
        // Find any button that says "Start Job" and tag it
        const buttons = container.querySelectorAll('button, a');
        buttons.forEach((btn) => {
            const text = (btn.textContent || '').trim().toLowerCase();
            if (text.includes('start job')) {
                btn.setAttribute('data-action', 'start-job');
            }
        });
    }

    enhanceTabBar(container) {
        // Find navs that look like tab bars and tag their anchors with data-tab
        const navs = container.querySelectorAll('footer nav, nav.fixed, nav.sticky, footer .grid, nav .grid');
        navs.forEach((nav) => {
            const links = nav.querySelectorAll('a, button');
            links.forEach((el) => {
                const labelEl = el.querySelector('span.text-xs');
                const label = (labelEl ? labelEl.textContent : el.textContent || '').trim().toLowerCase();
                // Normalize label to simple keys
                const key = label.replace(/\s+/g, ' ');
                const map = {
                    'home': 'home',
                    'feed': 'feed',
                    'jobs': 'jobs',
                    'my jobs': 'my_jobs',
                    'chat': 'chat',
                    'wallet': 'wallet',
                    'earnings': 'earnings',
                    'profile': 'profile'
                };
                if (map[key]) {
                    el.setAttribute('data-tab', map[key]);
                    el.style.cursor = 'pointer';
                }
            });
        });
    }

    enhanceBackButtons(container) {
        // Robust detection without unsupported selectors
        const candidates = container.querySelectorAll('button, a');
        candidates.forEach((el) => {
            const aria = (el.getAttribute('aria-label') || '').toLowerCase();
            const text = (el.textContent || '').trim().toLowerCase();
            const icon = el.querySelector('.material-symbols-outlined');
            const iconText = icon ? (icon.textContent || '').trim() : '';
            const svg = el.querySelector('svg');
            const svgClass = svg && (svg.getAttribute('class') || '');

            const looksBack =
                aria === 'back' ||
                text === 'back' ||
                text === 'close' ||
                iconText === 'arrow_back' ||
                iconText === 'arrow_back_ios_new' ||
                /\bfeather-x\b/.test(svgClass) ||
                /\bfeather\b/.test(svgClass) && /\bfeather-x\b/.test(svgClass);

            if (looksBack) {
                el.setAttribute('data-action', 'back');
            }
        });

        // As a final fallback, mark the first button inside a header as back
        const headerFirstButton = container.querySelector('header button');
        if (headerFirstButton && !headerFirstButton.hasAttribute('data-action')) {
            headerFirstButton.setAttribute('data-action', 'back');
        }
    }

    enhanceJobHistory(container) {
        // Find tab buttons with data-tab attributes
        const tabButtons = container.querySelectorAll('[data-tab]');
        const completedJobs = container.querySelector('#completed-jobs');
        const canceledJobs = container.querySelector('#canceled-jobs');
        
        if (!completedJobs || !canceledJobs) return;
        
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = button.getAttribute('data-tab');
                
                // Reset all tabs to inactive state
                tabButtons.forEach(btn => {
                    btn.className = 'flex-1 text-center py-3 border-b-2 border-transparent text-slate-500 dark:text-slate-400 font-bold text-sm cursor-pointer';
                });
                
                // Hide all job lists
                completedJobs.classList.add('hidden');
                canceledJobs.classList.add('hidden');
                
                if (tab === 'completed') {
                    // Show completed tab as active
                    button.className = 'flex-1 text-center py-3 border-b-2 border-primary text-primary font-bold text-sm cursor-pointer';
                    completedJobs.classList.remove('hidden');
                } else if (tab === 'canceled') {
                    // Show canceled tab as active
                    button.className = 'flex-1 text-center py-3 border-b-2 border-primary text-primary font-bold text-sm cursor-pointer';
                    canceledJobs.classList.remove('hidden');
                }
            });
        });
    }

    enhanceJobFeedMap(container) {
        const mapToggle = container.querySelector('#map-toggle');
        const jobListView = container.querySelector('#job-list-view');
        const mapView = container.querySelector('#map-view');
        
        if (!mapToggle || !jobListView || !mapView) return;
        
        console.log('🗺️ Setting up simple iframe-based map toggle');
        
        // Simple map toggle functionality
        mapToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const currentView = mapToggle.getAttribute('data-view');
            
            if (currentView === 'list') {
                // Switch to map view
                mapToggle.setAttribute('data-view', 'map');
                mapToggle.innerHTML = '<span class="material-symbols-outlined text-3xl">list</span>';
                jobListView.classList.add('hidden');
                mapView.classList.remove('hidden');
                console.log('✅ Switched to map view (iframe)');
            } else {
                // Switch to list view
                mapToggle.setAttribute('data-view', 'list');
                mapToggle.innerHTML = '<span class="material-symbols-outlined text-3xl">map</span>';
                mapView.classList.add('hidden');
                jobListView.classList.remove('hidden');
                console.log('✅ Switched to list view');
            }
        });
    }

    addNavigationOverlay(container, screenId) {
        // Add a floating navigation panel with toggle functionality
        const navOverlay = document.createElement('div');
        navOverlay.id = 'nav-overlay';
        navOverlay.className = 'fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg transition-all duration-300 ease-in-out';
        
        // Create toggle button
        const toggleButton = document.createElement('button');
        toggleButton.id = 'nav-toggle';
        toggleButton.className = 'fixed top-4 right-4 z-50 bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors cursor-pointer';
        toggleButton.innerHTML = '<span class="material-symbols-outlined text-xl">menu</span>';
        toggleButton.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.toggleNavigation();
        };
        
        // Create navigation panel (initially hidden)
        const navPanel = document.createElement('div');
        navPanel.id = 'nav-panel';
        navPanel.className = 'hidden bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-lg p-4 max-w-xs mt-12';
        navPanel.innerHTML = `
            <div class="mb-2">
                <div class="text-sm font-semibold text-gray-800 dark:text-gray-200">Navigation</div>
            </div>
            <div class="text-xs text-gray-600 dark:text-gray-400 mb-3">Current: ${this.screens[screenId].title}</div>
            <div class="space-y-1 max-h-64 overflow-y-auto">
                ${this.getNavigationOptions(screenId)}
            </div>
            <div class="mt-3 pt-2 border-t border-gray-200 dark:border-gray-600">
                <button onclick="prototype.toggleRole()" class="text-xs text-primary hover:underline">
                    Switch Role (${this.userRole || 'None'})
                </button>
            </div>
        `;
        
        navOverlay.appendChild(toggleButton);
        navOverlay.appendChild(navPanel);
        container.appendChild(navOverlay);
    }

    getNavigationOptions(currentScreenId) {
        const options = [];
        
        // Add role-specific navigation
        if (this.userRole === 'customer') {
            const customerFlow = [
                'customer_home', 'post_job_1', 'post_job_2', 'post_job_3', 'post_job_4',
                'job_posted_confirmation', 'job_detail_with_bids', 'accept_bid_confirm',
                'in_job_tracking', 'review_tip', 'customer_chat',
                'customer_wallet', 'customer_profile', 'customer_jobs_history'
            ];
            
            customerFlow.forEach(screenId => {
                if (this.screens[screenId]) {
                    const isActive = screenId === currentScreenId;
                    options.push(`
                        <button onclick="prototype.showScreen('${screenId}')" 
                                class="block w-full text-left px-2 py-1 rounded text-xs hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-primary/20 text-primary' : 'text-gray-700 dark:text-gray-300'}">
                            ${this.screens[screenId].title}
                        </button>
                    `);
                }
            });
        } else if (this.userRole === 'cleaner') {
            const cleanerFlow = [
                'cleaner_job_feed', 'job_detail_cleaner', 'place_bid', 'my_bids',
                'bid_detail', 'start_job', 'complete_job',
                'cleaner_chat', 'cleaner_earnings', 'cleaner_profile'
            ];
            
            cleanerFlow.forEach(screenId => {
                if (this.screens[screenId]) {
                    const isActive = screenId === currentScreenId;
                    options.push(`
                        <button onclick="prototype.showScreen('${screenId}')" 
                                class="block w-full text-left px-2 py-1 rounded text-xs hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-primary/20 text-primary' : 'text-gray-700 dark:text-gray-300'}">
                            ${this.screens[screenId].title}
                        </button>
                    `);
                }
            });
        } else {
            // Show all screens when no role is selected
            Object.keys(this.screens).forEach(screenId => {
                const isActive = screenId === currentScreenId;
                options.push(`
                    <button onclick="prototype.showScreen('${screenId}')" 
                            class="block w-full text-left px-2 py-1 rounded text-xs hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-primary/20 text-primary' : 'text-gray-700 dark:text-gray-300'}">
                        ${this.screens[screenId].title}
                    </button>
                `);
            });
        }

        return options.join('');
    }

    setupEventListeners() {
        // Add global event listeners for common interactions
        document.addEventListener('click', (e) => {
            // Handle role selection
            if (e.target.closest('[data-role="customer"]')) {
                this.userRole = 'customer';
                this.showScreen('customer_login');
            } else if (e.target.closest('[data-role="cleaner"]')) {
                this.userRole = 'cleaner';
                this.showScreen('cleaner_login');
            }

            // Handle back actions
            if (e.target.closest('[data-action="back"]')) {
                e.preventDefault();
                this.goBack();
                return;
            }

            // Handle opening job detail from job feed
            if (e.target.closest('[data-action="open-job"]')) {
                this.showScreen('job_detail_cleaner');
                return;
            }

            // Handle job feed filters
            const filterEl = e.target.closest('[data-filter]');
            if (filterEl && this.currentScreen === 'cleaner_job_feed') {
                const filter = filterEl.getAttribute('data-filter');
                this.applyJobFeedFilter(filter);
                return;
            }

            // Fallback: match by visible label inside the cleaner job feed
            if (this.currentScreen === 'cleaner_job_feed') {
                const label = (e.target.textContent || '').trim().toLowerCase();
                if (label === 'all' || label === 'today' || label === 'tomorrow') {
                    this.applyJobFeedFilter(label);
                    return;
                }
            }

            // Handle start job action from job detail
            if (e.target.closest('[data-action="start-job"]')) {
                this.showScreen('start_job');
                return;
            }

            // Handle general navigation with data-screen
            if (e.target.closest('[data-action="navigate"]')) {
                e.preventDefault();
                const screenId = e.target.closest('[data-action="navigate"]').getAttribute('data-screen');
                if (screenId) {
                    this.showScreen(screenId);
                }
                return;
            }

            // Handle common button interactions
            if (e.target.textContent.includes('Continue') || e.target.textContent.includes('Next')) {
                this.handleContinueButton(e.target);
            } else if (e.target.textContent.includes('Post a New Job')) {
                this.showScreen('post_job_1');
            } else if (e.target.textContent.includes('Place Bid')) {
                this.showScreen('place_bid');
            }

            // Handle tab bar navigation
            const tabEl = e.target.closest('[data-tab]');
            if (tabEl) {
                const tab = tabEl.getAttribute('data-tab');
                this.navigateTab(tab);
                return;
            }
        });
    }

    handleContinueButton(button) {
        const currentScreen = this.currentScreen;
        
        // Define flow sequences
        const flows = {
            'customer_login': 'customer_onboarding1',
            'customer_onboarding1': 'customer_onboarding_2',
            'customer_onboarding_2': 'customer_onboarding_3',
            'customer_onboarding_3': 'customer_onboarding_4',
            'customer_onboarding_4': 'customer_home',
            'cleaner_login': 'cleaner_onboarding_1',
            'cleaner_onboarding_1': 'cleaner_onboarding_2',
            'cleaner_onboarding_2': 'cleaner_onboarding_3',
            'cleaner_onboarding_3': 'cleaner_job_feed',
            'post_job_1': 'post_job_2',
            'post_job_2': 'post_job_3',
            'post_job_3': 'post_job_4',
            'post_job_4': 'job_posted_confirmation',
            'job_posted_confirmation': 'customer_home'
        };

        if (flows[currentScreen]) {
            this.showScreen(flows[currentScreen]);
        }
    }

    toggleNavigation() {
        const navPanel = document.getElementById('nav-panel');
        const toggleButton = document.getElementById('nav-toggle');
        
        if (navPanel && toggleButton) {
            if (navPanel.classList.contains('hidden')) {
                // Show navigation panel
                navPanel.classList.remove('hidden');
                toggleButton.innerHTML = '<span class="material-symbols-outlined text-xl">close</span>';
                toggleButton.classList.add('bg-gray-500');
                toggleButton.classList.remove('bg-primary');
                
                // Add click-outside-to-close functionality
                setTimeout(() => {
                    document.addEventListener('click', this.handleOutsideClick.bind(this));
                }, 100);
            } else {
                // Hide navigation panel
                this.hideNavigation();
            }
        }
    }

    hideNavigation() {
        const navPanel = document.getElementById('nav-panel');
        const toggleButton = document.getElementById('nav-toggle');
        
        if (navPanel && toggleButton) {
            navPanel.classList.add('hidden');
            toggleButton.innerHTML = '<span class="material-symbols-outlined text-xl">menu</span>';
            toggleButton.classList.remove('bg-gray-500');
            toggleButton.classList.add('bg-primary');
            
            // Remove click-outside listener
            document.removeEventListener('click', this.handleOutsideClick.bind(this));
        }
    }

    handleOutsideClick(event) {
        const navOverlay = document.getElementById('nav-overlay');
        const navPanel = document.getElementById('nav-panel');
        const toggleButton = document.getElementById('nav-toggle');
        
        // Don't close if clicking on the toggle button or navigation panel
        if (navOverlay && navPanel && toggleButton && 
            !navOverlay.contains(event.target) && 
            !toggleButton.contains(event.target)) {
            this.hideNavigation();
        }
    }

    toggleRole() {
        if (this.userRole === 'customer') {
            this.userRole = 'cleaner';
            this.showScreen('cleaner_job_feed');
        } else if (this.userRole === 'cleaner') {
            this.userRole = 'customer';
            this.showScreen('customer_home');
        } else {
            this.userRole = 'customer';
            this.showScreen('customer_home');
        }
    }

    goBack() {
        // Prefer stack if available
        const previous = this.navigationStack.pop() || this.getPreviousScreen();
        if (previous) {
            this.showScreen(previous, { isBack: true });
        } else {
            // Fallbacks based on role
            if (this.userRole === 'customer') this.showScreen('customer_home', { replace: true });
            else if (this.userRole === 'cleaner') this.showScreen('cleaner_job_feed', { replace: true });
            else this.showScreen('role_chooser', { replace: true });
        }
    }

    getPreviousScreen() {
        // Logical previous step for known flows
        const sequences = [
            ['customer_login', 'customer_onboarding1', 'customer_onboarding_2', 'customer_onboarding_3', 'customer_onboarding_4', 'customer_home'],
            ['cleaner_login', 'cleaner_onboarding_1', 'cleaner_onboarding_2', 'cleaner_onboarding_3', 'cleaner_job_feed'],
            ['post_job_1', 'post_job_2', 'post_job_3', 'post_job_4', 'job_posted_confirmation', 'customer_home']
        ];

        for (const seq of sequences) {
            const idx = seq.indexOf(this.currentScreen);
            if (idx > 0) return seq[idx - 1];
        }
        return null;
    }

    navigateTab(tabKey) {
        // Map tab keys to screens per role
        if (this.userRole === 'customer') {
            const route = {
                'home': 'customer_home',
                'jobs': 'customer_jobs_history',
                'chat': 'customer_chat',
                'wallet': 'customer_wallet',
                'profile': 'customer_profile'
            }[tabKey];
            if (route) this.showScreen(route);
            return;
        }

        if (this.userRole === 'cleaner') {
            const route = {
                'feed': 'cleaner_job_feed',
                'my_jobs': 'my_bids',
                'chat': 'cleaner_chat',
                'earnings': 'cleaner_earnings',
                'profile': 'cleaner_profile'
            }[tabKey];
            if (route) this.showScreen(route);
            return;
        }

        // If no role chosen, default to customer mappings
        const defaultRoute = {
            'home': 'customer_home',
            'jobs': 'customer_jobs_history',
            'chat': 'customer_chat',
            'wallet': 'customer_wallet',
            'profile': 'customer_profile',
            'feed': 'cleaner_job_feed',
            'my_jobs': 'my_bids',
            'earnings': 'cleaner_earnings'
        }[tabKey];
        if (defaultRoute) this.showScreen(defaultRoute);
    }

    applyJobFeedFilter(filter) {
        // Work against current DOM
        const container = document.getElementById('app');
        if (!container) return;
        const main = container.querySelector('main');
        if (!main) return;
        const cards = Array.from(main.querySelectorAll('.p-4.rounded-lg'));
        if (cards.length === 0) return;

        // Update active state on chips (visual hint)
        const setActive = (el, active) => {
            if (!el) return;
            el.classList.remove('bg-primary', 'text-white');
            el.classList.remove('bg-primary/10', 'dark:bg-primary/20', 'text-primary');
            if (active) {
                el.classList.add('bg-primary', 'text-white');
                el.setAttribute('aria-pressed', 'true');
            } else {
                el.classList.add('bg-primary/10', 'dark:bg-primary/20', 'text-primary');
                el.setAttribute('aria-pressed', 'false');
            }
        };
        setActive(this.jobFeedChips && this.jobFeedChips.all, filter === 'all');
        setActive(this.jobFeedChips && this.jobFeedChips.today, filter === 'today');
        setActive(this.jobFeedChips && this.jobFeedChips.tomorrow, filter === 'tomorrow');

        // Apply visibility rules
        cards.forEach((c) => (c.style.display = ''));
        if (filter === 'today') {
            cards.forEach((c, i) => {
                c.style.display = i < 3 ? '' : 'none';
            });
        } else if (filter === 'tomorrow') {
            cards.forEach((c, i) => {
                c.style.display = i === cards.length - 1 ? '' : 'none';
            });
        }
    }
}

// Initialize the prototype
const prototype = new CleanBidPrototype();
