/**
 * Eventix - Luxury Obsidian & Crimson Red Reservation Engine
 * High-craft, anti-AI-slop JavaScript architecture
 */

// Initial Catalog of Premium Events
const DEFAULT_EVENTS = [
    {
        id: "evt-001",
        title: "Cosmic Echoes: World Tour 2026",
        category: "music",
        date: "2026-11-28",
        time: "20:00",
        venue: "Cyber Arena",
        city: "San Francisco, CA",
        priceStarting: 65,
        rating: 4.9,
        badge: "SELLING FAST",
        capacitySold: "89%",
        image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80",
        description: "An extraordinary sensory experience blending progressive electronic synthesis, live orchestral strings, and massive 360-degree holographic laser visuals.",
        hasSeatSelection: true,
        tiers: [
            { id: "gen", name: "General Admission", price: 65, perks: "Floor access, Standard entry", available: 120 },
            { id: "vip", name: "VIP Lounge Pass", price: 145, perks: "Fast track lane, VIP Lounge & 2 free drinks", available: 45 },
            { id: "front", name: "Platinum Stage-Front", price: 260, perks: "Front row barrier, Soundcheck access, Signed Tour Poster", available: 18 }
        ],
        occupiedSeats: ["A3", "A4", "B5", "B6", "C1", "C2", "D7", "D8", "E4", "E5"]
    },
    {
        id: "evt-002",
        title: "NextGen AI & Autonomous Systems Summit",
        category: "tech",
        date: "2026-12-05",
        time: "09:30",
        venue: "Horizon Tech Convention Center",
        city: "New York, NY",
        priceStarting: 120,
        rating: 4.8,
        badge: "KEYNOTE EXCLUSIVE",
        capacitySold: "94%",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
        description: "The premier gathering of global AI researchers, robotics founders, and engineering leaders discussing multi-agent architectures, reasoning models, and quantum breakthroughs.",
        hasSeatSelection: false,
        tiers: [
            { id: "standard", name: "Standard Attendee", price: 120, perks: "Keynote access, Expo Hall pass, Lunch voucher", available: 200 },
            { id: "dev", name: "Developer Workshop Pass", price: 230, perks: "Hands-on labs, Code repositories, Speaker Q&A", available: 75 },
            { id: "exec", name: "Executive VIP All-Access", price: 450, perks: "Private executive dinner, 1-on-1 investor matchmaking, VIP lounge", available: 25 }
        ],
        occupiedSeats: []
    },
    {
        id: "evt-003",
        title: "Championship Arena: Final Showdown",
        category: "sports",
        date: "2026-12-12",
        time: "18:00",
        venue: "Metropolis Colosseum",
        city: "Chicago, IL",
        priceStarting: 55,
        rating: 4.9,
        badge: "HIGH DEMAND",
        capacitySold: "91%",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80",
        description: "Witness the ultimate high-stakes championship finals as the reigning champions clash against the rising underdogs under intense stadium floodlights.",
        hasSeatSelection: true,
        tiers: [
            { id: "upper", name: "Upper Tier Bleachers", price: 55, perks: "Full stadium panorama view", available: 160 },
            { id: "lower", name: "Lower Bowl Reserved", price: 120, perks: "Close court/pitch view, commemorative cup", available: 80 },
            { id: "court", name: "Courtside VIP Box", price: 340, perks: "Courtside recliner seat, gourmet catering, player tunnel pass", available: 12 }
        ],
        occupiedSeats: ["A1", "A2", "B3", "B4", "C8", "C9", "C10", "D1", "E9", "F5"]
    },
    {
        id: "evt-004",
        title: "Neon Laughs: All-Star Comedy Gala",
        category: "comedy",
        date: "2026-12-18",
        time: "19:30",
        venue: "Starlight Theater",
        city: "Los Angeles, CA",
        priceStarting: 40,
        rating: 4.7,
        badge: "ONLY 18 SEATS LEFT",
        capacitySold: "86%",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
        description: "An evening of non-stop, unfiltered hilarity featuring five Emmy-winning standup comedians and live improvisational roasts.",
        hasSeatSelection: true,
        tiers: [
            { id: "balcony", name: "Mezzanine & Balcony", price: 40, perks: "Elevated sightline, drink service", available: 90 },
            { id: "orch", name: "Orchestra Center Floor", price: 75, perks: "Prime audio zone, cushioned seating", available: 50 },
            { id: "table", name: "Front Row Cocktail Table", price: 135, perks: "Table service, champagne bottle, roast zone", available: 16 }
        ],
        occupiedSeats: ["A5", "A6", "B1", "B2", "D4", "E1", "E2"]
    },
    {
        id: "evt-005",
        title: "Electric Horizon 2027: New Year Countdown",
        category: "music",
        date: "2026-12-31",
        time: "21:00",
        venue: "Sunset Oceanfront Pier",
        city: "Miami, FL",
        priceStarting: 90,
        rating: 5.0,
        badge: "EXCLUSIVE",
        capacitySold: "98%",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
        description: "Ring in the new year at the beach with 4 massive stages, world-class DJs, midnight fireworks spectacular, and open-air illuminated installations.",
        hasSeatSelection: false,
        tiers: [
            { id: "gen", name: "Festival GA Pass", price: 90, perks: "Access to all 4 stages, food truck village", available: 250 },
            { id: "express", name: "Fast Track Express", price: 160, perks: "Priority entry, dedicated bars, premium restrooms", available: 80 },
            { id: "cabana", name: "VIP Beachside Cabana", price: 420, perks: "Private furnished cabana, bottle service, ocean view deck", available: 15 }
        ],
        occupiedSeats: []
    },
    {
        id: "evt-006",
        title: "Phantom of the Cyber Opera",
        category: "theatre",
        date: "2027-01-15",
        time: "19:00",
        venue: "Royal Grand Opera House",
        city: "London / Boston Tour",
        priceStarting: 50,
        rating: 4.9,
        badge: "CRITICALLY ACCLAIMED",
        capacitySold: "78%",
        image: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?auto=format&fit=crop&w=1200&q=80",
        description: "A breathtaking theatrical reimagining of the timeless gothic masterpiece, infused with cutting-edge kinetic staging and neo-classical synthesizer arrangements.",
        hasSeatSelection: true,
        tiers: [
            { id: "grand", name: "Upper Circle / Gallery", price: 50, perks: "Acoustic focal point, unobstructed stage view", available: 110 },
            { id: "dress", name: "Dress Circle Premium", price: 95, perks: "Centrally positioned, historic auditorium seats", available: 60 },
            { id: "box", name: "Private Royal Box", price: 210, perks: "Private salon box for 4, champagne & opera program", available: 8 }
        ],
        occupiedSeats: ["A7", "A8", "B8", "B9", "C5", "D3", "F1", "F2"]
    }
];

class ReservationApp {
    constructor() {
        this.events = this.loadEvents();
        this.bookings = this.loadBookings();
        this.currentFilter = "all";
        this.searchQuery = "";
        
        // Active Booking Flow State
        this.activeEvent = null;
        this.selectedTier = null;
        this.ticketCount = 1;
        this.selectedSeats = [];
        this.selectedAddons = [];
        this.promoDiscount = 0;
        this.appliedPromoCode = "";
        this.currentStep = 1;

        // Promo Codes Registry
        this.validPromos = {
            "WELCOME10": { rate: 0.10, desc: "10% Welcome Discount" },
            "EARLYBIRD": { rate: 0.15, desc: "15% Early Bird Discount" },
            "VIP20": { rate: 0.20, desc: "20% VIP Exclusive Discount" }
        };

        // Available Add-ons
        this.addonOptions = [
            { id: "parking", name: "Reserved VIP Parking Pass", price: 25, desc: "Guaranteed closest parking bay to the main entrance" },
            { id: "merch", name: "Official Commemorative Tour T-Shirt", price: 32, desc: "Limited edition unisex 100% heavyweight cotton tee" },
            { id: "lounge", name: "Exclusive Lounge & 2 Drink Tokens", price: 40, desc: "Early access lounge with private bar and artisanal cocktails" }
        ];

        this.initDOM();
        this.attachEventListeners();
        this.renderEvents();
        this.updateBookingsBadge();
        this.renderAdminOverview();
    }

    loadEvents() {
        const stored = localStorage.getItem("eventix_events_red_v1");
        if (stored) {
            try { return JSON.parse(stored); } catch (e) { console.error(e); }
        }
        localStorage.setItem("eventix_events_red_v1", JSON.stringify(DEFAULT_EVENTS));
        return JSON.parse(JSON.stringify(DEFAULT_EVENTS));
    }

    loadBookings() {
        const stored = localStorage.getItem("eventix_bookings_red_v1");
        return stored ? JSON.parse(stored) : [];
    }

    saveBookings() {
        localStorage.setItem("eventix_bookings_red_v1", JSON.stringify(this.bookings));
        this.updateBookingsBadge();
        this.renderAdminOverview();
    }

    saveEvents() {
        localStorage.setItem("eventix_events_red_v1", JSON.stringify(this.events));
    }

    initDOM() {
        this.eventsContainer = document.getElementById("eventsGrid");
        this.searchBar = document.getElementById("searchBar");
        this.filterPills = document.querySelectorAll(".filter-btn");
        this.bookingModal = document.getElementById("bookingModal");
        this.myBookingsModal = document.getElementById("myBookingsModal");
        this.adminModal = document.getElementById("adminModal");
        this.ticketSuccessModal = document.getElementById("ticketSuccessModal");
        this.bookingsBadge = document.getElementById("bookingsBadge");
    }

    attachEventListeners() {
        // Search Input
        this.searchBar.addEventListener("input", (e) => {
            this.searchQuery = e.target.value.toLowerCase().trim();
            this.renderEvents();
        });

        // Filter Pills
        this.filterPills.forEach(btn => {
            btn.addEventListener("click", () => {
                this.filterPills.forEach(b => {
                    b.classList.remove("bg-red-600", "text-white", "border-red-500");
                    b.classList.add("bg-[#121217]", "text-zinc-400", "border-white/5");
                });
                btn.classList.add("bg-red-600", "text-white", "border-red-500");
                btn.classList.remove("bg-[#121217]", "text-zinc-400", "border-white/5");

                this.currentFilter = btn.dataset.category;
                this.renderEvents();
            });
        });

        // Modal Close Buttons
        document.querySelectorAll("[data-close-modal]").forEach(btn => {
            btn.addEventListener("click", () => {
                const targetId = btn.getAttribute("data-close-modal");
                document.getElementById(targetId).classList.add("hidden");
            });
        });

        // Nav Buttons
        document.getElementById("openMyBookingsBtn").addEventListener("click", () => {
            this.openMyBookings();
        });

        document.getElementById("openAdminBtn").addEventListener("click", () => {
            this.openAdminPanel();
        });

        // Booking Modal Step Actions
        document.getElementById("btnStep1Next").addEventListener("click", () => this.handleStep1Next());
        document.getElementById("btnStep2Back").addEventListener("click", () => this.goToStep(1));
        document.getElementById("btnStep2Next").addEventListener("click", () => this.handleStep2Next());
        document.getElementById("btnStep3Back").addEventListener("click", () => this.goToStep(2));
        document.getElementById("btnConfirmPayment").addEventListener("click", () => this.processPayment());

        // Promo Code Button
        document.getElementById("applyPromoBtn").addEventListener("click", () => this.applyPromoCode());

        // Quantity controls
        document.getElementById("qtyMinus").addEventListener("click", () => {
            if (this.ticketCount > 1) {
                this.ticketCount--;
                document.getElementById("ticketQty").textContent = this.ticketCount;
                if (this.activeEvent.hasSeatSelection && this.selectedSeats.length > this.ticketCount) {
                    this.selectedSeats.pop();
                    this.renderSeatMap();
                }
                this.updateStep1Summary();
            }
        });

        document.getElementById("qtyPlus").addEventListener("click", () => {
            if (this.ticketCount < 8) {
                this.ticketCount++;
                document.getElementById("ticketQty").textContent = this.ticketCount;
                this.updateStep1Summary();
            } else {
                this.showToast("Maximum 8 tickets allowed per order", "warning");
            }
        });

        // Print Ticket Trigger
        document.getElementById("printTicketBtn").addEventListener("click", () => {
            window.print();
        });
    }

    renderEvents() {
        const filtered = this.events.filter(evt => {
            const matchesCat = this.currentFilter === "all" || evt.category === this.currentFilter;
            const matchesSearch = evt.title.toLowerCase().includes(this.searchQuery) ||
                                  evt.venue.toLowerCase().includes(this.searchQuery) ||
                                  evt.city.toLowerCase().includes(this.searchQuery);
            return matchesCat && matchesSearch;
        });

        this.eventsContainer.innerHTML = "";

        if (filtered.length === 0) {
            this.eventsContainer.innerHTML = `
                <div class="col-span-full py-20 text-center text-zinc-500">
                    <div class="w-14 h-14 mx-auto mb-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-red-500">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <p class="text-base font-bold text-zinc-300">No matching events found</p>
                    <p class="text-xs text-zinc-500 mt-1">Refine your search term or select another category filter</p>
                </div>
            `;
            return;
        }

        filtered.forEach(evt => {
            const dateObj = new Date(evt.date + "T" + evt.time);
            const dateFormatted = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            const timeFormatted = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

            const card = document.createElement("div");
            card.className = "surface-card overflow-hidden flex flex-col justify-between group";

            card.innerHTML = `
                <div>
                    <!-- Visual Header with macOS status pills -->
                    <div class="relative h-48 overflow-hidden bg-black">
                        <img src="${evt.image}" alt="${evt.title}" class="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition duration-500 ease-out" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-[#0f0f13] via-[#0f0f13]/30 to-black/60"></div>
                        
                        <!-- Top macOS Inline Bar -->
                        <div class="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-black/70 text-red-400 border border-red-500/30 backdrop-blur-md mono-font">
                                <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                ${evt.category}
                            </span>
                            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-black/60 text-zinc-300 border border-white/10 backdrop-blur-md">
                                ${evt.capacitySold} FILLED
                            </span>
                        </div>

                        <!-- Bottom Location & Date strip -->
                        <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-zinc-300">
                            <span class="flex items-center gap-1 text-[11px] font-medium text-zinc-200">
                                📍 ${evt.city}
                            </span>
                            <span class="text-amber-400 font-bold text-xs flex items-center gap-0.5">
                                ★ ${evt.rating}
                            </span>
                        </div>
                    </div>

                    <!-- Card Body -->
                    <div class="p-5">
                        <div class="flex items-center gap-2 text-xs font-semibold text-red-400 mb-1.5 mono-font">
                            <span>${dateFormatted}</span>
                            <span class="text-zinc-600">•</span>
                            <span>${timeFormatted}</span>
                        </div>
                        <h3 class="text-base font-bold text-white group-hover:text-red-400 transition leading-snug line-clamp-1">
                            ${evt.title}
                        </h3>
                        <p class="text-xs text-zinc-400 mt-1 flex items-center gap-1">
                            <span class="text-zinc-500">Venue:</span> ${evt.venue}
                        </p>
                        <p class="text-xs text-zinc-400 mt-2.5 line-clamp-2 leading-relaxed">
                            ${evt.description}
                        </p>
                    </div>
                </div>

                <!-- Inline Action Footer (No AI Slop, pure tactile precision) -->
                <div class="p-4 pt-0 mt-auto border-t border-white/[0.06]">
                    <div class="flex items-center justify-between pt-3.5">
                        <div>
                            <span class="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block">From</span>
                            <span class="text-lg font-extrabold text-white heading-font">$${evt.priceStarting}</span>
                        </div>
                        <button class="reserve-btn btn-crimson text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer" data-id="${evt.id}">
                            <span>Reserve Seat</span>
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </button>
                    </div>
                </div>
            `;

            card.querySelector(".reserve-btn").addEventListener("click", () => {
                this.startReservation(evt.id);
            });

            this.eventsContainer.appendChild(card);
        });
    }

    startReservation(eventId) {
        const evt = this.events.find(e => e.id === eventId);
        if (!evt) return;

        this.activeEvent = evt;
        this.selectedTier = evt.tiers[0];
        this.ticketCount = 1;
        this.selectedSeats = [];
        this.selectedAddons = [];
        this.promoDiscount = 0;
        this.appliedPromoCode = "";

        // Reset Inputs
        document.getElementById("attendeeName").value = "";
        document.getElementById("attendeeEmail").value = "";
        document.getElementById("attendeePhone").value = "";
        document.getElementById("promoCodeInput").value = "";
        document.getElementById("promoFeedback").classList.add("hidden");

        // Header info
        document.getElementById("modalEventTitle").textContent = evt.title;
        document.getElementById("modalEventMeta").textContent = `${evt.venue} • ${evt.city}`;
        document.getElementById("ticketQty").textContent = "1";

        this.renderTiers();

        const seatSection = document.getElementById("seatSelectionSection");
        if (evt.hasSeatSelection) {
            seatSection.classList.remove("hidden");
            this.renderSeatMap();
        } else {
            seatSection.classList.add("hidden");
        }

        this.renderAddons();
        this.updateStep1Summary();
        this.goToStep(1);

        this.bookingModal.classList.remove("hidden");
    }

    renderTiers() {
        const container = document.getElementById("tiersContainer");
        container.innerHTML = "";

        this.activeEvent.tiers.forEach((tier, index) => {
            const isSelected = index === 0;
            const btn = document.createElement("div");
            btn.className = `tier-card p-3.5 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                isSelected ? "border-red-600 bg-red-950/30 text-white" : "border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700"
            }`;
            btn.dataset.tierId = tier.id;

            btn.innerHTML = `
                <div>
                    <div class="flex items-center gap-2">
                        <span class="font-bold text-sm text-white">${tier.name}</span>
                        ${index === 1 ? '<span class="text-[9px] bg-red-600/20 text-red-400 border border-red-500/30 px-1.5 py-0.2 rounded font-mono uppercase">Popular</span>' : ''}
                    </div>
                    <p class="text-xs text-zinc-400 mt-0.5">${tier.perks}</p>
                </div>
                <div class="text-right ml-4">
                    <span class="text-base font-extrabold text-white heading-font">$${tier.price}</span>
                    <span class="text-[10px] text-zinc-500 block font-mono">/ ticket</span>
                </div>
            `;

            btn.addEventListener("click", () => {
                document.querySelectorAll(".tier-card").forEach(el => {
                    el.classList.remove("border-red-600", "bg-red-950/30");
                    el.classList.add("border-zinc-800", "bg-zinc-900/50");
                });
                btn.classList.add("border-red-600", "bg-red-950/30");
                btn.classList.remove("border-zinc-800", "bg-zinc-900/50");

                this.selectedTier = tier;
                this.updateStep1Summary();
            });

            container.appendChild(btn);
        });
    }

    renderSeatMap() {
        const grid = document.getElementById("seatMapGrid");
        grid.innerHTML = "";

        const rows = ["A", "B", "C", "D", "E", "F"];
        const cols = 10;

        rows.forEach(rowLetter => {
            const rowWrapper = document.createElement("div");
            rowWrapper.className = "flex items-center gap-1.5 justify-center";

            const label = document.createElement("span");
            label.className = "w-5 text-[10px] font-mono font-bold text-zinc-500 text-center";
            label.textContent = rowLetter;
            rowWrapper.appendChild(label);

            for (let c = 1; c <= cols; c++) {
                const seatId = `${rowLetter}${c}`;
                const seatEl = document.createElement("div");
                seatEl.className = "seat";
                seatEl.textContent = c;
                seatEl.dataset.seatId = seatId;

                const isOccupied = this.activeEvent.occupiedSeats.includes(seatId);
                const isSelected = this.selectedSeats.includes(seatId);
                const isVIPRow = (rowLetter === "A" || rowLetter === "B");

                if (isOccupied) {
                    seatEl.classList.add("occupied");
                    seatEl.title = `Seat ${seatId} (Booked)`;
                } else if (isSelected) {
                    seatEl.classList.add("selected");
                    seatEl.title = `Seat ${seatId} (Selected)`;
                } else {
                    seatEl.classList.add("available");
                    if (isVIPRow) seatEl.classList.add("vip");
                    seatEl.title = `Seat ${seatId} ${isVIPRow ? '(VIP Front Row)' : ''}`;
                }

                seatEl.addEventListener("click", () => {
                    if (isOccupied) return;
                    this.toggleSeat(seatId);
                });

                rowWrapper.appendChild(seatEl);

                if (c === 5) {
                    const aisle = document.createElement("div");
                    aisle.className = "w-3";
                    rowWrapper.appendChild(aisle);
                }
            }

            grid.appendChild(rowWrapper);
        });

        const selectedSeatsBadge = document.getElementById("selectedSeatsDisplay");
        if (this.selectedSeats.length > 0) {
            selectedSeatsBadge.textContent = this.selectedSeats.join(", ");
        } else {
            selectedSeatsBadge.textContent = "Auto-assign if unselected";
        }
    }

    toggleSeat(seatId) {
        const idx = this.selectedSeats.indexOf(seatId);
        if (idx >= 0) {
            this.selectedSeats.splice(idx, 1);
        } else {
            if (this.selectedSeats.length >= this.ticketCount) {
                this.selectedSeats.shift();
            }
            this.selectedSeats.push(seatId);
        }
        this.renderSeatMap();
        this.updateStep1Summary();
    }

    renderAddons() {
        const container = document.getElementById("addonsContainer");
        container.innerHTML = "";

        this.addonOptions.forEach(addon => {
            const wrapper = document.createElement("label");
            wrapper.className = "surface-card p-3.5 rounded-xl border border-zinc-800 flex items-start justify-between cursor-pointer hover:border-zinc-700 transition";

            wrapper.innerHTML = `
                <div class="flex items-start gap-3">
                    <input type="checkbox" value="${addon.id}" class="addon-checkbox mt-0.5 rounded bg-zinc-900 border-zinc-700 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" />
                    <div>
                        <span class="font-bold text-xs text-white">${addon.name}</span>
                        <p class="text-[11px] text-zinc-400 mt-0.5">${addon.desc}</p>
                    </div>
                </div>
                <span class="text-xs font-mono font-bold text-red-400 ml-4">+$${addon.price}</span>
            `;

            const checkbox = wrapper.querySelector(".addon-checkbox");
            checkbox.addEventListener("change", (e) => {
                if (e.target.checked) {
                    this.selectedAddons.push(addon);
                } else {
                    this.selectedAddons = this.selectedAddons.filter(a => a.id !== addon.id);
                }
            });

            container.appendChild(wrapper);
        });
    }

    updateStep1Summary() {
        if (!this.selectedTier) return;
        const subtotal = this.selectedTier.price * this.ticketCount;
        document.getElementById("step1Subtotal").textContent = `$${subtotal.toFixed(2)}`;
    }

    goToStep(stepNumber) {
        this.currentStep = stepNumber;
        document.querySelectorAll(".booking-step-content").forEach(el => el.classList.add("hidden"));
        document.getElementById(`bookingStep${stepNumber}`).classList.remove("hidden");

        // Update Step Indicators
        document.querySelectorAll(".step-indicator").forEach((ind, index) => {
            const stepIndex = index + 1;
            const circle = ind.querySelector(".step-circle");
            if (stepIndex < stepNumber) {
                circle.className = "step-circle w-6 h-6 rounded-md bg-emerald-600 text-white flex items-center justify-center text-xs font-bold";
                circle.innerHTML = "✓";
            } else if (stepIndex === stepNumber) {
                circle.className = "step-circle w-6 h-6 rounded-md bg-red-600 text-white flex items-center justify-center text-xs font-bold ring-2 ring-red-500/40";
                circle.textContent = stepIndex;
            } else {
                circle.className = "step-circle w-6 h-6 rounded-md bg-zinc-800 text-zinc-400 flex items-center justify-center text-xs font-bold";
                circle.textContent = stepIndex;
            }
        });
    }

    handleStep1Next() {
        if (!this.selectedTier) {
            this.showToast("Please choose a ticket tier to continue", "error");
            return;
        }

        if (this.activeEvent.hasSeatSelection && this.selectedSeats.length < this.ticketCount) {
            const rows = ["A", "B", "C", "D", "E", "F"];
            for (const r of rows) {
                for (let c = 1; c <= 10; c++) {
                    const sid = `${r}${c}`;
                    if (!this.activeEvent.occupiedSeats.includes(sid) && !this.selectedSeats.includes(sid)) {
                        this.selectedSeats.push(sid);
                        if (this.selectedSeats.length === this.ticketCount) break;
                    }
                }
                if (this.selectedSeats.length === this.ticketCount) break;
            }
            this.renderSeatMap();
            this.showToast(`Auto-assigned ${this.ticketCount} optimal seat(s)`, "info");
        }

        this.goToStep(2);
    }

    handleStep2Next() {
        const name = document.getElementById("attendeeName").value.trim();
        const email = document.getElementById("attendeeEmail").value.trim();

        if (!name || !email) {
            this.showToast("Please enter your name and email address", "warning");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showToast("Please enter a valid email address", "warning");
            return;
        }

        this.renderReviewSummary();
        this.goToStep(3);
    }

    calculateTotals() {
        const ticketBase = this.selectedTier.price * this.ticketCount;
        const addonsTotal = this.selectedAddons.reduce((sum, a) => sum + a.price, 0);
        const subtotal = ticketBase + addonsTotal;
        const discountAmount = subtotal * this.promoDiscount;
        const discountedSubtotal = subtotal - discountAmount;
        const serviceFee = (discountedSubtotal * 0.05);
        const grandTotal = discountedSubtotal + serviceFee;

        return {
            ticketBase,
            addonsTotal,
            subtotal,
            discountAmount,
            serviceFee,
            grandTotal
        };
    }

    renderReviewSummary() {
        const totals = this.calculateTotals();

        document.getElementById("reviewEventTitle").textContent = this.activeEvent.title;
        document.getElementById("reviewEventDate").textContent = `${this.activeEvent.date} at ${this.activeEvent.time}`;
        document.getElementById("reviewVenue").textContent = `${this.activeEvent.venue}, ${this.activeEvent.city}`;
        document.getElementById("reviewTierCount").textContent = `${this.ticketCount}x ${this.selectedTier.name} ($${this.selectedTier.price} each)`;
        document.getElementById("reviewSeats").textContent = this.activeEvent.hasSeatSelection ? this.selectedSeats.join(", ") : "General Admission Area";

        const addonsList = document.getElementById("reviewAddonsList");
        addonsList.innerHTML = "";
        if (this.selectedAddons.length > 0) {
            this.selectedAddons.forEach(addon => {
                const li = document.createElement("div");
                li.className = "flex justify-between text-xs text-zinc-300 py-1";
                li.innerHTML = `<span>+ ${addon.name}</span><span class="font-mono">$${addon.price.toFixed(2)}</span>`;
                addonsList.appendChild(li);
            });
        } else {
            addonsList.innerHTML = `<span class="text-[11px] text-zinc-500 italic">No optional add-ons selected</span>`;
        }

        document.getElementById("reviewTicketSubtotal").textContent = `$${totals.ticketBase.toFixed(2)}`;
        
        const promoRow = document.getElementById("reviewPromoRow");
        if (this.promoDiscount > 0) {
            promoRow.classList.remove("hidden");
            document.getElementById("reviewPromoLabel").textContent = `Promo (${this.appliedPromoCode}):`;
            document.getElementById("reviewPromoAmount").textContent = `-$${totals.discountAmount.toFixed(2)}`;
        } else {
            promoRow.classList.add("hidden");
        }

        document.getElementById("reviewServiceFee").textContent = `$${totals.serviceFee.toFixed(2)}`;
        document.getElementById("reviewGrandTotal").textContent = `$${totals.grandTotal.toFixed(2)}`;
    }

    applyPromoCode() {
        const input = document.getElementById("promoCodeInput");
        const code = input.value.trim().toUpperCase();
        const feedback = document.getElementById("promoFeedback");

        if (this.validPromos[code]) {
            const promo = this.validPromos[code];
            this.promoDiscount = promo.rate;
            this.appliedPromoCode = code;
            feedback.className = "text-xs font-semibold text-emerald-400 mt-1 block font-mono";
            feedback.textContent = `✓ ${promo.desc} applied!`;
            this.renderReviewSummary();
            this.showToast(`Code ${code} activated successfully`, "success");
        } else {
            feedback.className = "text-xs font-semibold text-red-400 mt-1 block font-mono";
            feedback.textContent = "Invalid code. Use: WELCOME10, EARLYBIRD, VIP20";
        }
        feedback.classList.remove("hidden");
    }

    processPayment() {
        const confirmBtn = document.getElementById("btnConfirmPayment");
        const originalContent = confirmBtn.innerHTML;

        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
            Issuing Digital Pass...
        `;

        setTimeout(() => {
            confirmBtn.disabled = false;
            confirmBtn.innerHTML = originalContent;

            const name = document.getElementById("attendeeName").value.trim();
            const email = document.getElementById("attendeeEmail").value.trim();
            const phone = document.getElementById("attendeePhone").value.trim();
            const totals = this.calculateTotals();
            const bookingId = "RED-" + Math.floor(100000 + Math.random() * 900000);

            const newBooking = {
                id: bookingId,
                eventId: this.activeEvent.id,
                eventTitle: this.activeEvent.title,
                eventDate: this.activeEvent.date,
                eventTime: this.activeEvent.time,
                venue: this.activeEvent.venue,
                city: this.activeEvent.city,
                tier: this.selectedTier.name,
                tierPrice: this.selectedTier.price,
                quantity: this.ticketCount,
                seats: [...this.selectedSeats],
                addons: [...this.selectedAddons],
                attendee: { name, email, phone },
                totalPaid: totals.grandTotal,
                bookedAt: new Date().toISOString(),
                status: "VERIFIED",
                qrPayload: `EVENTIX:${bookingId}:${this.activeEvent.id}:${email}`
            };

            this.bookings.unshift(newBooking);
            this.saveBookings();

            if (this.selectedSeats.length > 0) {
                this.activeEvent.occupiedSeats.push(...this.selectedSeats);
                this.saveEvents();
            }

            this.bookingModal.classList.add("hidden");
            this.renderSuccessTicket(newBooking);

            // Trigger Celebration Confetti
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 140,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#e50914', '#ffffff', '#ff4d58', '#991b1b']
                });
            }

            this.showToast("Pass Reserved! Digital ticket issued.", "success");
        }, 1000);
    }

    renderSuccessTicket(booking) {
        document.getElementById("ticketIdDisplay").textContent = booking.id;
        document.getElementById("ticketEventTitle").textContent = booking.eventTitle;
        document.getElementById("ticketDateTime").textContent = `${booking.eventDate} at ${booking.eventTime}`;
        document.getElementById("ticketVenue").textContent = `${booking.venue}, ${booking.city}`;
        document.getElementById("ticketAttendee").textContent = booking.attendee.name;
        document.getElementById("ticketTier").textContent = `${booking.quantity}x ${booking.tier}`;
        document.getElementById("ticketSeats").textContent = booking.seats.length > 0 ? booking.seats.join(", ") : "General Admission Floor";
        document.getElementById("ticketTotal").textContent = `$${booking.totalPaid.toFixed(2)}`;

        const qrContainer = document.getElementById("ticketQRCodeContainer");
        qrContainer.innerHTML = this.generateCleanQRCodeSVG(booking.id);

        this.ticketSuccessModal.classList.remove("hidden");
    }

    generateCleanQRCodeSVG(seedText) {
        const size = 120;
        const modules = 21;
        const blockSize = size / modules;
        let rects = "";

        const drawFinder = (startX, startY) => {
            let str = "";
            for (let r = 0; r < 7; r++) {
                for (let c = 0; c < 7; c++) {
                    if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
                        str += `<rect x="${(startX + c) * blockSize}" y="${(startY + r) * blockSize}" width="${blockSize}" height="${blockSize}" fill="#08080a"/>`;
                    }
                }
            }
            return str;
        };

        rects += drawFinder(0, 0);
        rects += drawFinder(modules - 7, 0);
        rects += drawFinder(0, modules - 7);

        let seed = 0;
        for (let i = 0; i < seedText.length; i++) {
            seed = (seed * 31 + seedText.charCodeAt(i)) % 9999999;
        }

        for (let r = 0; r < modules; r++) {
            for (let c = 0; c < modules; c++) {
                const inTopLeft = r < 8 && c < 8;
                const inTopRight = r < 8 && c >= modules - 8;
                const inBottomLeft = r >= modules - 8 && c < 8;

                if (!inTopLeft && !inTopRight && !inBottomLeft) {
                    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                    if (seed % 2 === 0) {
                        rects += `<rect x="${c * blockSize}" y="${r * blockSize}" width="${blockSize}" height="${blockSize}" fill="#08080a"/>`;
                    }
                }
            }
        }

        return `
            <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="mx-auto rounded-lg bg-white p-2 border border-zinc-200">
                ${rects}
            </svg>
        `;
    }

    openMyBookings() {
        const container = document.getElementById("myBookingsList");
        container.innerHTML = "";

        if (this.bookings.length === 0) {
            container.innerHTML = `
                <div class="py-12 text-center text-zinc-500">
                    <div class="w-12 h-12 mx-auto mb-3 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center text-red-500 font-mono text-lg">
                        🎟️
                    </div>
                    <p class="text-sm font-bold text-zinc-300">Ticket Vault Empty</p>
                    <p class="text-xs text-zinc-500 mt-0.5">Explore the upcoming events and secure your admission pass.</p>
                </div>
            `;
        } else {
            this.bookings.forEach(b => {
                const item = document.createElement("div");
                item.className = "surface-card p-4 rounded-xl border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4";

                item.innerHTML = `
                    <div class="space-y-1">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-mono font-bold text-red-400 bg-red-950/40 border border-red-800/40 px-2 py-0.5 rounded">
                                ${b.id}
                            </span>
                            <span class="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold px-2 py-0.5 rounded">
                                ${b.status}
                            </span>
                        </div>
                        <h4 class="text-sm font-bold text-white">${b.eventTitle}</h4>
                        <p class="text-xs text-zinc-400">📅 ${b.eventDate} at ${b.eventTime} • 📍 ${b.venue}</p>
                        <p class="text-xs text-zinc-300">
                            🎟️ <strong>${b.quantity}x ${b.tier}</strong>
                            ${b.seats.length > 0 ? `• Seats: <span class="text-red-400 font-mono font-semibold">${b.seats.join(', ')}</span>` : ''}
                        </p>
                    </div>

                    <div class="flex items-center gap-3">
                        <div class="text-right mr-2">
                            <span class="text-[10px] font-mono text-zinc-500 block">TOTAL PAID</span>
                            <span class="text-base font-bold text-white heading-font">$${b.totalPaid.toFixed(2)}</span>
                        </div>
                        <button class="view-tix-btn px-3 py-1.5 text-xs font-semibold btn-crimson rounded-lg transition" data-id="${b.id}">
                            View Pass
                        </button>
                        <button class="cancel-tix-btn px-3 py-1.5 text-xs font-semibold btn-secondary rounded-lg transition" data-id="${b.id}">
                            Cancel
                        </button>
                    </div>
                `;

                item.querySelector(".view-tix-btn").addEventListener("click", () => {
                    this.myBookingsModal.classList.add("hidden");
                    this.renderSuccessTicket(b);
                });

                item.querySelector(".cancel-tix-btn").addEventListener("click", () => {
                    if (confirm(`Cancel reservation ${b.id}? Seats will be released back to the event.`)) {
                        this.cancelReservation(b.id);
                    }
                });

                container.appendChild(item);
            });
        }

        this.myBookingsModal.classList.remove("hidden");
    }

    cancelReservation(bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) return;

        const evt = this.events.find(e => e.id === booking.eventId);
        if (evt && booking.seats.length > 0) {
            evt.occupiedSeats = evt.occupiedSeats.filter(s => !booking.seats.includes(s));
            this.saveEvents();
        }

        this.bookings = this.bookings.filter(b => b.id !== bookingId);
        this.saveBookings();
        this.showToast(`Reservation ${bookingId} cancelled`, "info");
        this.openMyBookings();
    }

    updateBookingsBadge() {
        const count = this.bookings.length;
        if (count > 0) {
            this.bookingsBadge.textContent = count;
            this.bookingsBadge.classList.remove("hidden");
        } else {
            this.bookingsBadge.classList.add("hidden");
        }
    }

    openAdminPanel() {
        this.renderAdminOverview();
        this.adminModal.classList.remove("hidden");
    }

    renderAdminOverview() {
        const totalSales = this.bookings.reduce((sum, b) => sum + b.totalPaid, 0);
        const totalTicketsSold = this.bookings.reduce((sum, b) => sum + b.quantity, 0);

        document.getElementById("adminTotalRevenue").textContent = `$${totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        document.getElementById("adminTicketsSold").textContent = totalTicketsSold;
        document.getElementById("adminTotalBookings").textContent = this.bookings.length;
        document.getElementById("adminActiveEvents").textContent = this.events.length;

        const tbody = document.getElementById("adminBookingsTableBody");
        tbody.innerHTML = "";

        if (this.bookings.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-zinc-500 text-xs font-mono">No customer reservations in register.</td></tr>`;
            return;
        }

        this.bookings.forEach(b => {
            const tr = document.createElement("tr");
            tr.className = "border-b border-zinc-800/80 hover:bg-zinc-800/30 transition text-xs";

            tr.innerHTML = `
                <td class="py-3 px-3 font-mono font-bold text-red-400">${b.id}</td>
                <td class="py-3 px-3">
                    <div class="font-medium text-white">${b.attendee.name}</div>
                    <div class="text-[11px] text-zinc-400 font-mono">${b.attendee.email}</div>
                </td>
                <td class="py-3 px-3 text-zinc-200 font-medium">${b.eventTitle}</td>
                <td class="py-3 px-3">
                    <span class="text-zinc-300">${b.quantity}x ${b.tier}</span>
                    ${b.seats.length > 0 ? `<div class="text-[10px] text-red-400 font-mono">${b.seats.join(', ')}</div>` : ''}
                </td>
                <td class="py-3 px-3 font-bold font-mono text-emerald-400">$${b.totalPaid.toFixed(2)}</td>
                <td class="py-3 px-3">
                    <button class="checkin-btn px-2.5 py-1 text-[11px] font-mono font-semibold rounded ${b.checkedIn ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' : 'bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white transition'}" data-id="${b.id}">
                        ${b.checkedIn ? '✓ ADMITTED' : 'SCAN TICKET'}
                    </button>
                </td>
            `;

            tr.querySelector(".checkin-btn").addEventListener("click", () => {
                b.checkedIn = !b.checkedIn;
                this.saveBookings();
                this.renderAdminOverview();
                this.showToast(b.checkedIn ? `Guest ${b.attendee.name} admitted` : `Check-in reversed for ${b.id}`, "info");
            });

            tbody.appendChild(tr);
        });
    }

    showToast(message, type = "info") {
        const toast = document.createElement("div");
        const colors = {
            success: "bg-red-700 border-red-500 text-white shadow-red-950/60",
            error: "bg-zinc-900 border-red-600 text-white",
            warning: "bg-amber-900 border-amber-600 text-amber-200",
            info: "bg-zinc-900 border-zinc-700 text-white"
        };

        toast.className = `fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border shadow-2xl text-xs font-semibold animate-in ${colors[type] || colors.info}`;
        toast.innerHTML = `
            <span>${message}</span>
            <button class="ml-2 text-white/70 hover:text-white text-base leading-none">&times;</button>
        `;

        toast.querySelector("button").addEventListener("click", () => toast.remove());
        document.body.appendChild(toast);

        setTimeout(() => {
            if (toast.parentElement) toast.remove();
        }, 3500);
    }
}

// Instantiate on DOM load
window.addEventListener("DOMContentLoaded", () => {
    window.app = new ReservationApp();
});
