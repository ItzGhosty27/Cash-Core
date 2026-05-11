/**
NexBank - Professional Fintech Logic
Handles state, transitions, and transactions via LocalStorage
**/

// --- STATE MANAGEMENT ---
let state = {
    lastTx: null,
    activeTradeCoin: null,
    activeTradeType: null,
    user: {
        name: "Ryan",
        phone: "01835554665",
        pin: "1234",
        balance: 25450.00,
        savings: 1000.00,
        points: 50,
        currency: "BDT", // BDT or USD
        avatar: "https://ui-avatars.com/api/?name=Ryan&background=059669&color=fff",
        contacts: ["01711223344", "01988776655"],
        subscriptions: [],
        loan: {
            limit: 5000,
            active: 0,
            payable: 0,
            original: 0,
            rate: 0,
            dueDate: null,
            score: 600,
            history: []
        },
        crypto: {
            wallet: {}, // { "BTC": { amount: 0, avgPrice: 0 } }
            history: []
        }
    },
    market: {
        BTC: 7245000, ETH: 325400, BNB: 75000, SOL: 16500, USDT: 120, XRP: 150, USDC: 120, DOGE: 17, 
        ADA: 50, TRX: 33, DOT: 800, LINK: 1350, LTC: 9500, AVAX: 3500, SHIB: 0.002, MATIC: 80, 
        UNI: 1050, ATOM: 1150, XLM: 18, ICP: 1400, FIL: 700, VET: 6.5, APT: 1050, ARB: 150, 
        OP: 250, RNDR: 1000, SUI: 200, PEPE: 0.0001, KAS: 25, TON: 800
    },
    prevMarket: {
        BTC: 7245000, ETH: 325400, BNB: 75000, SOL: 16500, USDT: 120, XRP: 150, USDC: 120, DOGE: 17, 
        ADA: 50, TRX: 33, DOT: 800, LINK: 1350, LTC: 9500, AVAX: 3500, SHIB: 0.002, MATIC: 80, 
        UNI: 1050, ATOM: 1150, XLM: 18, ICP: 1400, FIL: 700, VET: 6.5, APT: 1050, ARB: 150, 
        OP: 250, RNDR: 1000, SUI: 200, PEPE: 0.0001, KAS: 25, TON: 800
    },
    transactions: [],
    notifications: [],
    failedAttempts: 0,
    isLocked: false,
    lockUntil: 0,
    isBalanceVisible: false,
    currentTab: 'home',
    theme: 'light',
    lastActivity: Date.now()
};

const AVAILABLE_SUBS = [
    { name: "YouTube Premium", price: 450, icon: "fa-youtube", prefix: "fa-brands", color: "#FF0000" },
    { name: "Spotify", price: 300, icon: "fa-spotify", prefix: "fa-brands", color: "#1DB954" },
    { name: "Netflix", price: 1200, icon: "fa-play", prefix: "fa-solid", color: "#E50914" },
    { name: "Amazon Music", price: 250, icon: "fa-amazon", prefix: "fa-brands", color: "#FF9900" },
    { name: "SoundCloud Go+", price: 600, icon: "fa-soundcloud", prefix: "fa-brands", color: "#FF3300" },
    { name: "Tidal", price: 900, icon: "fa-music", prefix: "fa-solid", color: "#000" },
    { name: "Disney+", price: 800, icon: "fa-play", prefix: "fa-solid", color: "#113CCF" },
    { name: "Amazon Prime Video", price: 300, icon: "fa-video", prefix: "fa-solid", color: "#00A8E1" },
    { name: "Crunchyroll", price: 400, icon: "fa-clapperboard", prefix: "fa-solid", color: "#F47521" },
    { name: "Google One", price: 200, icon: "fa-google", prefix: "fa-brands", color: "#4285F4" },
    { name: "Dropbox", price: 1000, icon: "fa-dropbox", prefix: "fa-brands", color: "#0061FF" },
    { name: "iCloud+", price: 150, icon: "fa-cloud", prefix: "fa-solid", color: "#007AFF" },
    { name: "Notion", price: 500, icon: "fa-file-lines", prefix: "fa-solid", color: "#000" },
    { name: "Canva", price: 1200, icon: "fa-palette", prefix: "fa-solid", color: "#00C4CC" },
    { name: "Microsoft 365", price: 600, icon: "fa-microsoft", prefix: "fa-brands", color: "#0078D4" },
    { name: "MyFitnessPal", price: 800, icon: "fa-heart-pulse", prefix: "fa-solid", color: "#0066EE" },
    { name: "Fitbit Premium", price: 900, icon: "fa-watch", prefix: "fa-solid", color: "#00B0B9" },
    { name: "Nike Training Club", price: 500, icon: "fa-check", prefix: "fa-solid", color: "#000" },
    { name: "Xbox Game Pass", price: 1000, icon: "fa-xbox", prefix: "fa-brands", color: "#107C10" },
    { name: "PlayStation Plus", price: 900, icon: "fa-playstation", prefix: "fa-brands", color: "#003087" },
    { name: "Apple Arcade", price: 300, icon: "fa-gamepad", prefix: "fa-solid", color: "#000" },
    { name: "Skillshare", price: 2000, icon: "fa-laptop-code", prefix: "fa-solid", color: "#00FF84" },
    { name: "Brilliant", price: 1500, icon: "fa-lightbulb", prefix: "fa-solid", color: "#000" },
    { name: "Duolingo Plus", price: 500, icon: "fa-language", prefix: "fa-solid", color: "#58CC02" },
    { name: "Paramount+", price: 700, icon: "fa-tv", prefix: "fa-solid", color: "#0064FF" },
    { name: "Peacock", price: 500, icon: "fa-feather", prefix: "fa-solid", color: "#000" },
    { name: "Discovery+", price: 400, icon: "fa-earth-americas", prefix: "fa-solid", color: "#000" },
    { name: "Viu", price: 300, icon: "fa-v", prefix: "fa-solid", color: "#FFC107" },
    { name: "Adobe Creative Cloud", price: 4500, icon: "fa-adobe", prefix: "fa-brands", color: "#FF0000" },
    { name: "Figma", price: 1200, icon: "fa-figma", prefix: "fa-brands", color: "#F24E1E" },
    { name: "CapCut Pro", price: 500, icon: "fa-scissors", prefix: "fa-solid", color: "#000" },
    { name: "Grammarly Premium", price: 1000, icon: "fa-pen-nib", prefix: "fa-solid", color: "#15C39A" },
    { name: "QuillBot Premium", price: 700, icon: "fa-feather", prefix: "fa-solid", color: "#499250" },
    { name: "Headspace", price: 900, icon: "fa-circle", prefix: "fa-solid", color: "#FF8239" },
    { name: "Calm", price: 1000, icon: "fa-mountain", prefix: "fa-solid", color: "#49A9E3" },
    { name: "Strava Premium", price: 800, icon: "fa-strava", prefix: "fa-brands", color: "#FC4C02" },
    { name: "Peloton", price: 1500, icon: "fa-bicycle", prefix: "fa-solid", color: "#DF1C2F" },
    { name: "ChatGPT Plus", price: 2000, icon: "fa-robot", prefix: "fa-solid", color: "#74AA9C" },
    { name: "Midjourney", price: 1500, icon: "fa-wand-magic-sparkles", prefix: "fa-solid", color: "#000" },
    { name: "TradingView", price: 1500, icon: "fa-chart-line", prefix: "fa-solid", color: "#131722" },
    { name: "Coinbase One", price: 1200, icon: "fa-coins", prefix: "fa-solid", color: "#0052FF" },
    { name: "Proton VPN", price: 700, icon: "fa-shield-halved", prefix: "fa-solid", color: "#6D4AFF" },
    { name: "NordVPN", price: 900, icon: "fa-shield", prefix: "fa-solid", color: "#4687FF" },
    { name: "ExpressVPN", price: 1000, icon: "fa-lock", prefix: "fa-solid", color: "#E71D20" },
    { name: "Telegram Premium", price: 400, icon: "fa-telegram", prefix: "fa-brands", color: "#229ED9" },
    { name: "Discord Nitro", price: 800, icon: "fa-discord", prefix: "fa-brands", color: "#5865F2" },
    { name: "Coursera", price: 5000, icon: "fa-graduation-cap", prefix: "fa-solid", color: "#0056D2" },
    { name: "edX", prefix: "fa-solid", price: 4000, icon: "fa-university", color: "#02262B" },
    { name: "Udemy", prefix: "fa-solid", price: 1500, icon: "fa-chalkboard-user", color: "#A435F0" },
    { name: "LinkedIn", price: 2500, icon: "fa-linkedin", prefix: "fa-brands", color: "#0077B5" },
    { name: "Hulu", prefix: "fa-solid", price: 800, icon: "fa-h", color: "#1CE783" },
    { name: "Max", prefix: "fa-solid", price: 1000, icon: "fa-m", color: "#0047FF" },
    { name: "Apple Music", prefix: "fa-solid", price: 500, icon: "fa-music", color: "#FA243C" }
];

const AVAILABLE_CRYPTO = [
    { id: "BTC", name: "Bitcoin", icon: "fa-bitcoin", prefix: "fa-brands", color: "#f7931a" },
    { id: "ETH", name: "Ethereum", icon: "fa-ethereum", prefix: "fa-brands", color: "#627eea" },
    { id: "BNB", name: "Binance", icon: "fa-b", prefix: "fa-solid", color: "#f3ba2f" },
    { id: "SOL", name: "Solana", icon: "fa-s", prefix: "fa-solid", color: "#14f195" },
    { id: "USDT", name: "Tether", icon: "fa-tether", prefix: "fa-brands", color: "#26a17b" },
    { id: "XRP", name: "XRP", icon: "fa-xmark", prefix: "fa-solid", color: "#23292f" },
    { id: "USDC", name: "USD Coin", icon: "fa-dollar-sign", prefix: "fa-solid", color: "#2775ca" },
    { id: "DOGE", name: "Dogecoin", icon: "fa-dog", prefix: "fa-solid", color: "#c2a633" },
    { id: "ADA", name: "Cardano", icon: "fa-a", prefix: "fa-solid", color: "#0033ad" },
    { id: "TRX", name: "TRON", icon: "fa-t", prefix: "fa-solid", color: "#ef0027" },
    { id: "DOT", name: "Polkadot", icon: "fa-ellipsis", prefix: "fa-solid", color: "#e6007a" },
    { id: "LINK", name: "Chainlink", icon: "fa-link", prefix: "fa-solid", color: "#2a5ada" },
    { id: "LTC", name: "Litecoin", icon: "fa-litecoin-sign", prefix: "fa-solid", color: "#345d9d" },
    { id: "AVAX", name: "Avalanche", icon: "fa-v", prefix: "fa-solid", color: "#e84142" },
    { id: "SHIB", name: "Shiba Inu", icon: "fa-dog", prefix: "fa-solid", color: "#ff0000" },
    { id: "MATIC", name: "Polygon", icon: "fa-hexagon-nodes", prefix: "fa-solid", color: "#8247e5" },
    { id: "UNI", name: "Uniswap", icon: "fa-clover", prefix: "fa-solid", color: "#ff007a" },
    { id: "ATOM", name: "Cosmos", icon: "fa-atom", prefix: "fa-solid", color: "#2e3148" },
    { id: "XLM", name: "Stellar", icon: "fa-rocket", prefix: "fa-solid", color: "#000000" },
    { id: "ICP", name: "Internet Computer", icon: "fa-infinity", prefix: "fa-solid", color: "#292a2e" },
    { id: "FIL", name: "Filecoin", icon: "fa-file", prefix: "fa-solid", color: "#00ecff" },
    { id: "VET", name: "VeChain", icon: "fa-v", prefix: "fa-solid", color: "#15bdff" },
    { id: "APT", name: "Aptos", icon: "fa-a", prefix: "fa-solid", color: "#000000" },
    { id: "ARB", name: "Arbitrum", icon: "fa-a", prefix: "fa-solid", color: "#28a0f0" },
    { id: "OP", name: "Optimism", icon: "fa-circle-dot", prefix: "fa-solid", color: "#ff0420" },
    { id: "RNDR", name: "Render", icon: "fa-r", prefix: "fa-solid", color: "#000000" },
    { id: "SUI", name: "Sui", icon: "fa-droplet", prefix: "fa-solid", color: "#6fbcf0" },
    { id: "PEPE", name: "Pepe", icon: "fa-frog", prefix: "fa-solid", color: "#7cc344" },
    { id: "KAS", name: "Kaspa", icon: "fa-k", prefix: "fa-solid", color: "#70c0b9" },
    { id: "TON", name: "Toncoin", icon: "fa-t", prefix: "fa-solid", color: "#0088cc" }
];

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initClock();
    setupAuthInputs();
    setupNavigation();
    initTheme();
    initInteractiveVisa();
    setupLoanListeners();
    initMarketSimulation();
    setupSidebarHaptics();
    
    // Splash Screen Transition Logic
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if (splash) {
            splash.style.transform = 'translateY(-100%)';
            setTimeout(() => splash.classList.add('hidden'), 800);
        }
    }, 2000); // Reduced to 2 seconds for a snappier feel
});

function loadData() {
    const saved = localStorage.getItem('cashcore_state');
    if (saved) {
        state = JSON.parse(saved);
        
        // Force unlock for existing saved accounts
        state.isLocked = false;
        state.failedAttempts = 0;

        // Data Safety: Ensure new properties exist for old saved accounts
        // Fix: Migrate string array to object array if necessary
        if (!state.user.subscriptions || (state.user.subscriptions.length > 0 && typeof state.user.subscriptions[0] === 'string')) state.user.subscriptions = [];
        if (!state.user.loan) state.user.loan = { limit: 5000, active: 0, payable: 0, original: 0, rate: 0, dueDate: null, score: 600, history: [] };
        if (!state.user.crypto) state.user.crypto = { wallet: {}, history: [] };
        else if (!state.user.crypto.history) state.user.crypto.history = [];
        
        if (!state.market || Object.keys(state.market).length < 10) {
            state.market = { 
                BTC: 7245000, ETH: 325400, BNB: 75000, SOL: 16500, USDT: 120, XRP: 150, USDC: 120, DOGE: 17, 
                ADA: 50, TRX: 33, DOT: 800, LINK: 1350, LTC: 9500, AVAX: 3500, SHIB: 0.002, MATIC: 80, 
                UNI: 1050, ATOM: 1150, XLM: 18, ICP: 1400, FIL: 700, VET: 6.5, APT: 1050, ARB: 150, 
                OP: 250, RNDR: 1000, SUI: 200, PEPE: 0.0001, KAS: 25, TON: 800
            };
        }
        if (!state.prevMarket) state.prevMarket = {};
        if (!state.user.points) state.user.points = 0;
        if (!state.theme) state.theme = 'light';
    } else {
        // Mock initial transactions
        state.transactions = [
            { id: 1, type: 'Added', amount: 5000, date: new Date().toISOString(), target: 'Bank Transfer' },
            { id: 2, type: 'Bills', amount: -1200, date: new Date().toISOString(), target: 'Electricity' }
        ];
        saveState();
    }
}

function initMarketSimulation() {
    setInterval(() => {
        state.prevMarket = { ...state.market };
        for (let coin in state.market) {
            const change = 1 + (Math.random() * 0.04 - 0.02); // +/- 2%
            state.market[coin] *= change;
        }
        if (state.currentTab === 'crypto') {
            const searchQuery = document.getElementById('crypto-search')?.value || '';
            renderCryptoPage(searchQuery);
        }
        renderDashboard(); // Keep dashboard preview updated with market
    }, 5000);
}

function startBackgroundProcesses() {
    // Interest simulation: +0.01% every 30 seconds
    setInterval(() => {
        state.user.savings *= 1.0001;
        saveState();
        if(state.currentTab === 'home') renderDashboard();
    }, 30000);

    setInterval(() => {
        checkLoanStatus();
    }, 10000);

    // Auto Logout check
    setInterval(checkSession, 10000);
}

// --- CRYPTO TRADING LOGIC ---
function renderCryptoPage(filter = '') {
    const walletContainer = document.getElementById('crypto-wallet-list');
    const marketContainer = document.getElementById('crypto-market-list');
    const query = filter.toLowerCase();
    let totalValue = 0;
    let totalInvested = 0;

    walletContainer.innerHTML = '';
    marketContainer.innerHTML = '';

    const filteredMarket = AVAILABLE_CRYPTO.filter(c => c.name.toLowerCase().includes(query) || c.id.toLowerCase().includes(query));

    filteredMarket.forEach(coin => {
        const currentPrice = state.market[coin.id];
        const prevPrice = state.prevMarket[coin.id] || currentPrice;
        const trendClass = currentPrice >= prevPrice ? 'up' : 'down';
        const arrow = currentPrice >= prevPrice ? '↑' : '↓';
        const owned = state.user.crypto.wallet[coin.id] || { amount: 0, avgPrice: 0 };

        // Market Card
        const mCard = document.createElement('div');
        mCard.className = 'crypto-card';
        mCard.innerHTML = `
            <div class="coin-icon" style="background:${coin.color}"><i class="${coin.prefix || 'fa-solid'} ${coin.icon}"></i></div>
            <div class="coin-info"><h5>${coin.name}</h5><span>${coin.id}/BDT</span></div>
            <div class="coin-stats">
                <span id="price-${coin.id}" class="coin-price ${trendClass}">${arrow} ${currentPrice.toFixed(2)}</span>
                <button class="btn-small btn-buy" onclick="openTradePage('${coin.id}', 'BUY')">Buy</button>
            </div>
        `;
        marketContainer.appendChild(mCard);

        // Wallet Card
        if (owned.amount > 0) {
            const curValue = owned.amount * currentPrice;
            const invested = owned.amount * owned.avgPrice;
            const pl = curValue - invested;
            const plPer = (pl / invested) * 100;
            totalValue += curValue;
            totalInvested += invested;

            const wCard = document.createElement('div');
            wCard.className = 'crypto-card';
            wCard.innerHTML = `
                <div class="coin-icon" style="background:${coin.color}"><i class="${coin.prefix || 'fa-solid'} ${coin.icon}"></i></div>
                <div class="coin-info">
                    <h5>${owned.amount.toFixed(4)} ${coin.id}</h5>
                    <span>Avg: ${owned.avgPrice.toFixed(2)} BDT</span>
                </div>
                <div class="coin-stats">
                    <span class="coin-price ${trendClass}">${arrow} ${curValue.toFixed(2)} BDT</span>
                    <span class="pl-tag ${pl >= 0 ? 'profit' : 'loss'}">
                        ${pl >= 0 ? '↑' : '↓'} ${Math.abs(plPer).toFixed(2)}%
                    </span>
                    <div class="trade-btn-group">
                        <button class="btn-small btn-buy" onclick="openTradePage('${coin.id}', 'BUY')">Buy</button>
                        <button class="btn-small btn-sell" onclick="openTradePage('${coin.id}', 'SELL')">Sell</button>
                    </div>
                </div>
            `;
            walletContainer.appendChild(wCard);
        }
    });

    document.getElementById('crypto-total-value').innerText = totalValue.toFixed(2) + " BDT";
    const totalPL = totalValue - totalInvested;
    const plEl = document.getElementById('crypto-total-pl');
    plEl.innerText = (totalPL >= 0 ? '+' : '') + totalPL.toFixed(2) + " BDT";
    plEl.style.color = totalPL >= 0 ? '#10b981' : '#ef4444';
    renderCryptoHistory();
}

function openTradePage(coinId, type) {
    state.activeTradeCoin = coinId;
    state.activeTradeType = type;
    
    const coin = AVAILABLE_CRYPTO.find(c => c.id === coinId);
    const price = state.market[coinId];
    const owned = state.user.crypto.wallet[coinId] || { amount: 0 };

    document.getElementById('trade-crypto-title').innerText = `${type} ${coin.name}`;
    document.getElementById('trade-coin-icon-box').style.background = coin.color;
    document.getElementById('trade-coin-icon').className = `${coin.prefix || 'fa-solid'} ${coin.icon}`;
    document.getElementById('trade-price-label').innerHTML = `Current Price: <b>${price.toFixed(2)} BDT</b>`;
    document.getElementById('trade-owned-info').innerText = type === 'SELL' ? `Holdings: ${owned.amount.toFixed(4)} ${coinId}` : `Available: ${state.user.balance.toFixed(2)} BDT`;
    
    // Clear inputs
    document.getElementById('trade-crypto-amount').value = '';
    document.getElementById('trade-wallet-number').value = '';
    updateTradePreview();
    
    document.getElementById('confirm-crypto-trade-btn').onclick = () => executeTrade(coinId, type);
    switchTab('trade-crypto');
}

function updateTradePreview() {
    const amt = parseFloat(document.getElementById('trade-crypto-amount').value) || 0;
    const coinId = state.activeTradeCoin;
    const type = state.activeTradeType;
    const price = state.market[coinId] || 0;
    
    const subtotal = amt * price;
    const fee = subtotal * 0.015;
    const final = type === 'BUY' ? subtotal + fee : subtotal - fee;

    document.getElementById('trade-crypto-total').innerText = subtotal.toFixed(2);
    document.getElementById('trade-crypto-fee').innerText = fee.toFixed(2);
    document.getElementById('trade-crypto-final').innerText = final.toFixed(2);
}

async function executeTrade(coinId, type) {
    const amt = parseFloat(document.getElementById('trade-crypto-amount').value);
    const walletNum = document.getElementById('trade-wallet-number').value;
    const price = state.market[coinId];
    const total = amt * price;
    const fee = total * 0.015;

    if (!amt || amt <= 0 || !walletNum) {
        triggerErrorAnimation('.service-form-container');
        return showToast("Please fill all details", "error");
    }

    if (type === 'BUY') {
        if (state.user.balance < (total + fee)) return showToast("Insufficient Balance", "error");
    } else {
        if (!state.user.crypto.wallet[coinId] || state.user.crypto.wallet[coinId].amount < amt) {
            triggerErrorAnimation('#trade-amount');
            return showToast("Insufficient Crypto Holdings", "error");
        }
    }

    // Simulation experience
    document.getElementById('loading-overlay').classList.remove('hidden');
    document.querySelector('#loading-overlay p').innerText = "Connecting to server...";
    await new Promise(r => setTimeout(r, 1000));
    document.querySelector('#loading-overlay p').innerText = "Processing transaction...";
    await new Promise(r => setTimeout(r, 1000));

    // Market Realism - random price slip
    if (Math.random() < 0.2) {
        document.getElementById('loading-overlay').classList.add('hidden');
        return showToast("Market Volatility! Price changed. Try again.", "warning");
    }

    if (type === 'BUY') {
        state.user.balance -= (total + fee);
        const owned = state.user.crypto.wallet[coinId] || { amount: 0, avgPrice: 0 };
        const newAmount = owned.amount + amt;
        const newAvg = ((owned.avgPrice * owned.amount) + total) / newAmount;
        state.user.crypto.wallet[coinId] = { amount: newAmount, avgPrice: newAvg };
    } else {
        state.user.balance += (total - fee);
        state.user.crypto.wallet[coinId].amount -= amt;
        if (state.user.crypto.wallet[coinId].amount <= 0) delete state.user.crypto.wallet[coinId];
    }

    processTransaction({ 
        type: `Crypto ${type}`, 
        amount: type === 'BUY' ? -(total + fee) : (total - fee), 
        target: `${amt} ${coinId}` 
    });

    saveState();
    document.getElementById('loading-overlay').classList.add('hidden');
    closeTradeModal();
    showToast(`${type} Successful!`, "success");
    renderCryptoPage();
}

function saveState() {
    localStorage.setItem('cashcore_state', JSON.stringify(state));
}

// --- SESSION & THEME HELPERS ---
function resetSessionTimer() {
    state.lastActivity = Date.now();
}

function checkSession() {
    if (Date.now() - state.lastActivity > 120000) { // 2 minutes inactivity
        showToast("Session expired", "error");
        location.reload();
    }
}

function initTheme() {
    if (state.theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// --- AUTHENTICATION ---
function setupAuthInputs() {
    const pinInput = document.getElementById('login-pin');
    const toggleBtn = document.getElementById('toggle-pin-view');

    if (toggleBtn && pinInput) {
        toggleBtn.addEventListener('click', () => {
            const isPassword = pinInput.type === 'password';
            pinInput.type = isPassword ? 'text' : 'password';
            toggleBtn.querySelector('i').className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
        });
    }

    document.getElementById('login-btn').addEventListener('click', handleLogin);
}

let hapticCtx = null;
function playHapticSound(type) {
    try {
        if (!hapticCtx) hapticCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (hapticCtx.state === 'suspended') hapticCtx.resume();

        const osc = hapticCtx.createOscillator();
        const gain = hapticCtx.createGain();
        osc.connect(gain);
        gain.connect(hapticCtx.destination);

        if (type === 'hover') {
            osc.frequency.setValueAtTime(1200, hapticCtx.currentTime);
            gain.gain.setValueAtTime(0.01, hapticCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, hapticCtx.currentTime + 0.04);
            osc.start();
            osc.stop(hapticCtx.currentTime + 0.04);
        } else {
            osc.frequency.setValueAtTime(600, hapticCtx.currentTime);
            gain.gain.setValueAtTime(0.04, hapticCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, hapticCtx.currentTime + 0.08);
            osc.start();
            osc.stop(hapticCtx.currentTime + 0.08);
        }
    } catch (e) { /* Audio context might be blocked until first user interaction */ }
}

function setupSidebarHaptics() {
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('mouseenter', () => playHapticSound('hover'));
        item.addEventListener('click', () => playHapticSound('click'));
    });
}

function handleLogin() {
    const enteredPin = document.getElementById('login-pin').value;
    
    if (enteredPin === state.user.pin) {
        showToast("Access Granted", "success");
        
        // Access Granted
        const authScreen = document.getElementById('auth-screen');
        const appContainer = document.getElementById('app-container');
        
        authScreen.classList.remove('active');
        appContainer.classList.remove('hidden');
        
        // ONLY render data after successful login
        renderDashboard();
        startBackgroundProcesses();
    } else {
        showToast("Incorrect PIN", "error");
        triggerErrorAnimation('.auth-container');
    }
}

function handleForgotPin() {
    const phone = prompt("Verify registered phone number (e.g. 01835554665):");
    if (phone === state.user.phone) {
        const newPin = prompt("Enter new 4-digit PIN:");
        if (newPin && newPin.length === 4 && !isNaN(newPin)) {
            state.user.pin = newPin;
            state.failedAttempts = 0;
            saveState();
            showToast("PIN Reset Successful", "success");
        } else {
            showToast("Invalid PIN format", "error");
        }
    } else if (phone !== null) {
        showToast("Phone number does not match", "error");
    }
}

function togglePINVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    icon.className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
}

// --- LOAN PREVIEW LOGIC ---
function setupLoanListeners() {
    const amountInput = document.getElementById('take-loan-amount');
    const durationInput = document.getElementById('take-loan-duration');
    
    if (amountInput && durationInput) {
        const updatePreview = () => {
            const val = parseFloat(amountInput.value) || 0;
            const rate = calculateInterest(val);
            document.getElementById('preview-rate').innerText = (rate * 100) + "%";
            document.getElementById('preview-total').innerText = (val + (val * rate)).toFixed(2);
        };
        amountInput.addEventListener('input', updatePreview);
        durationInput.addEventListener('change', updatePreview);
    }
}

// --- LOAN SYSTEM LOGIC ---
function calculateInterest(amount) {
    if (amount <= 1000) return 0.05;
    if (amount <= 5000) return 0.10;
    return 0.15;
}

function renderLoanPage() {
    const l = state.user.loan;
    document.getElementById('loan-credit-score').innerText = l.score;
    document.getElementById('loan-available-limit').innerText = l.limit.toFixed(2) + " BDT";
    document.getElementById('loan-active-amount').innerText = l.active.toFixed(2) + " BDT";
    document.getElementById('max-loan-allowed').innerText = l.limit;

    const activeSection = document.getElementById('active-loan-section');
    const promptSection = document.getElementById('take-loan-prompt');

    if (l.active > 0) {
        activeSection.classList.remove('hidden');
        promptSection.classList.add('hidden');
        document.getElementById('loan-remaining-payable').innerText = l.payable.toFixed(2) + " BDT";
        document.getElementById('loan-display-rate').innerText = (l.rate * 100) + "%";
        document.getElementById('loan-display-date').innerText = new Date(l.dueDate).toLocaleDateString();
        
        const progress = ((l.original - l.payable) / l.original) * 100;
        document.getElementById('loan-repay-progress').style.width = Math.max(0, progress) + "%";
    } else {
        activeSection.classList.add('hidden');
        promptSection.classList.remove('hidden');
    }

    const historyList = document.getElementById('loan-history-list');
    historyList.innerHTML = '';
    l.history.forEach(h => {
        const li = document.createElement('li');
        li.className = 'tx-item';
        li.innerHTML = `
            <div class="tx-icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
            <div class="tx-details">
                <h5>Loan: ${h.amount} BDT</h5>
                <span>${new Date(h.date).toLocaleDateString()}</span>
            </div>
            <div class="tx-amt amt-negative">${h.status}</div>
        `;
        historyList.appendChild(li);
    });
}

async function requestLoanProcess() {
    const amount = parseFloat(document.getElementById('take-loan-amount').value);
    const duration = parseInt(document.getElementById('take-loan-duration').value);

    if (!amount || amount <= 0 || amount > state.user.loan.limit) {
        triggerErrorAnimation('#take-loan-page .service-form-container');
        return showToast("Invalid amount or exceeds limit", "error");
    }

    document.getElementById('loading-overlay').classList.remove('hidden');
    document.querySelector('#loading-overlay p').innerText = "Checking Credit Eligibility...";
    
    await new Promise(res => setTimeout(res, 2000));

    const rate = calculateInterest(amount);
    const total = amount + (amount * rate);
    const dueDate = Date.now() + (duration * 24 * 60 * 60 * 1000);

    state.user.loan.active = amount;
    state.user.loan.payable = total;
    state.user.loan.original = total;
    state.user.loan.rate = rate;
    state.user.loan.dueDate = dueDate;
    state.user.balance += amount;

    state.user.loan.history.unshift({
        amount, date: Date.now(), status: 'Disbursed'
    });

    saveState();
    document.getElementById('loading-overlay').classList.add('hidden');
    showToast("Loan Approved! Funds Disbursed.", "success");
    switchTab('loan');
}

function setFullRepay() {
    document.getElementById('repay-amount').value = state.user.loan.payable;
}

function handleRepayment() {
    const amount = parseFloat(document.getElementById('repay-amount').value);
    const l = state.user.loan;

    if (!amount || amount <= 0 || amount > l.payable) return showToast("Invalid payment amount", "error");
    if (state.user.balance < amount) return showToast("Insufficient Main Balance", "error");

    state.user.balance -= amount;
    l.payable -= amount;

    if (l.payable <= 0) {
        l.active = 0;
        l.payable = 0;
        // Reward Credit Score
        const isLate = Date.now() > l.dueDate;
        if (!isLate) {
            l.score = Math.min(900, l.score + 50);
            l.limit += 2000;
            showToast("Loan cleared on time! Limit Increased.", "success");
        } else {
            showToast("Loan cleared (Late). Score penalized.", "warning");
        }
        l.dueDate = null;
    }

    processTransaction({ type: 'Loan Repay', amount: -amount, target: 'BB Credit Dept' });
    saveState();
    switchTab('loan');
}

function checkLoanStatus() {
    const l = state.user.loan;
    if (l.active > 0 && l.dueDate) {
        const warning = document.getElementById('loan-due-warning');
        if (Date.now() > l.dueDate) {
            warning.classList.remove('hidden');
            // Apply Penalty once
            if (!l.penaltyApplied) {
                const penalty = l.payable * 0.02;
                l.payable += penalty;
                l.score = Math.max(300, l.score - 100);
                l.limit = Math.max(1000, l.limit - 500);
                l.penaltyApplied = true;
                saveState();
                showToast("Penalty applied due to late payment!", "error");
            }
        } else {
            warning.classList.add('hidden');
            l.penaltyApplied = false;
        }
    }
}

// --- 3D INTERACTIVE VISA ---
function initInteractiveVisa() {
    const card = document.getElementById('interactive-visa');
    let isDown = false;

    card.addEventListener('mousedown', () => isDown = true);
    window.addEventListener('mouseup', () => {
        isDown = false;
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (centerY - y) / 3;
        const rotateY = (x - centerX) / 3;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('touchstart', () => isDown = true);
    card.addEventListener('touchend', () => {
        isDown = false;
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
}

// --- UI UPDATES ---
function renderDashboard() {
    const balEl = document.getElementById('balance-amount');
    const savEl = document.getElementById('savings-amount');
    
    if (state.isBalanceVisible) {
        balEl.innerText = state.user.balance.toFixed(2);
        balEl.classList.remove('balance-hidden');
    } else {
        balEl.innerText = '••••••';
        balEl.classList.add('balance-hidden');
    }
    
    savEl.innerText = state.user.savings.toFixed(2);
    document.getElementById('display-name').innerText = state.user.name;
    document.getElementById('profile-name').innerText = state.user.name;
    document.getElementById('profile-phone').innerText = state.user.phone;
    document.getElementById('card-user-name').innerText = state.user.name;
    document.getElementById('user-points').innerText = state.user.points || 0;

    // Update Crypto Preview Card
    const ownedCoins = Object.keys(state.user.crypto.wallet);
    const miniContainer = document.getElementById('dashboard-mini-coins');
    if (miniContainer) miniContainer.innerHTML = '';
    
    let totalVal = 0;
    let totalInv = 0;

    // Calculate totals for ALL owned assets
    ownedCoins.forEach(id => {
        const owned = state.user.crypto.wallet[id];
        totalVal += (owned.amount * state.market[id]);
        totalInv += (owned.amount * owned.avgPrice);
    });

    // Display icons for top holdings only
    ownedCoins.slice(0, 4).forEach(id => {
        const coin = AVAILABLE_CRYPTO.find(c => c.id === id);
        if (coin && miniContainer) {
            const icon = document.createElement('i');
            icon.className = `${coin.prefix || 'fa-solid'} ${coin.icon}`;
            icon.style.background = coin.color;
            miniContainer.appendChild(icon);
        }
    });

    const plPer = totalInv > 0 ? ((totalVal - totalInv) / totalInv) * 100 : 0;
    const plEl = document.getElementById('dashboard-crypto-pl');
    if (plEl) {
        plEl.innerHTML = `${plPer >= 0 ? '+' : ''}${plPer.toFixed(2)}% <i class="fa-solid fa-caret-${plPer >= 0 ? 'up' : 'down'}"></i>`;
        plEl.style.color = plPer >= 0 ? '#10b981' : '#ef4444';
    }

    document.getElementById('dashboard-crypto-val').innerText = totalVal.toFixed(2) + " BDT";
    const spentEl = document.getElementById('dashboard-crypto-spent');
    if (spentEl) spentEl.innerText = `Spent: ${totalInv.toFixed(2)} BDT`;

    const progress = Math.min((state.user.points / 1000) * 100, 100);
    if(document.getElementById('points-progress')) document.getElementById('points-progress').style.width = progress + '%';
    
    const profileImg = document.getElementById('profile-pic-large');
    if(profileImg) profileImg.src = `https://ui-avatars.com/api/?name=${state.user.name}&background=059669&color=fff`;
    
    // Render Recent Tx
    const list = document.getElementById('recent-tx-list');
    list.innerHTML = '';
    state.transactions.slice(0, 4).forEach(tx => {
        list.appendChild(createTxElement(tx));
    });
    renderAnalytics();
}

function createTxElement(tx) {
    const li = document.createElement('li');
    li.className = 'tx-item';
    const isNeg = tx.amount < 0;
    const date = new Date(tx.date).toLocaleDateString([], { month: 'short', day: 'numeric' });
    
    li.innerHTML = `
        <div class="tx-icon"><i class="fa-solid ${getTxIcon(tx.type)}"></i></div>
        <div class="tx-details">
            <h5>${tx.type}: ${tx.target}</h5>
            <span>${date}</span>
        </div>
        <div class="tx-amt ${isNeg ? 'amt-negative' : 'amt-positive'}">
            ${isNeg ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
        </div>
    `;
    return li;
}

function getTxIcon(type) {
    switch(type) {
        case 'Sent': return 'fa-paper-plane';
        case 'Added': return 'fa-plus';
        case 'Bills': return 'fa-lightbulb';
        case 'Cash Out': return 'fa-money-bill-transfer';
        default: return 'fa-receipt';
    }
}

async function processTransaction(txData) {
    // Realistic delay + Network Simulation
    document.getElementById('loading-overlay').classList.remove('hidden');
    
    await new Promise(res => setTimeout(res, 1500));
    
    // 10% chance of random failure
    if (Math.random() < 0.1) {
        document.getElementById('loading-overlay').classList.add('hidden');
        showToast("Network Error. Try again.", "error");
        const modal = document.querySelector('.modal-card');
        modal.classList.add('shake');
        setTimeout(() => modal.classList.remove('shake'), 500);
        return;
    }

    state.transactions.unshift({
        id: 'TXN' + Math.floor(Math.random()*1000000),
        ...txData,
        date: new Date().toISOString()
    });

    saveState();
    document.getElementById('loading-overlay').classList.add('hidden');
    showReceipt(state.transactions[0]);
    renderDashboard();
}

function showReceipt(tx) {
    state.lastTx = tx;
    document.getElementById('receipt-choice-view').classList.remove('hidden');
    document.getElementById('receipt-details-view').classList.add('hidden');
    document.getElementById('receipt-qr-view').classList.add('hidden');
    document.getElementById('receipt-modal').classList.remove('hidden');
}

function handleReceiptChoice(choice) {
    const tx = state.lastTx;
    document.getElementById('receipt-choice-view').classList.add('hidden');
    
    if (choice === 'qr') {
        const qrImg = document.getElementById('receipt-qr-img');
        // Construct detailed info string for the QR
        const qrData = encodeURIComponent(
            `CASH CORE RECEIPT\n` +
            `ID: ${tx.id}\nTarget: ${tx.target}\n` +
            `Amount: ${Math.abs(tx.amount).toFixed(2)} BDT\n` +
            `Date: ${new Date(tx.date).toLocaleString()}\nStatus: SUCCESS`
        );
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${qrData}`;
        document.getElementById('receipt-qr-view').classList.remove('hidden');
    } else {
        const details = document.getElementById('receipt-details');
        details.innerHTML = `
            <div style="border-bottom: 1px solid #eee; margin-bottom: 12px; padding-bottom: 8px;"><strong>OFFICIAL E-RECEIPT</strong></div>
            <p>TXN REFERENCE: <span style="float:right; font-weight:600">${tx.id}</span></p>
            <p>PAID TO: <span style="float:right; font-weight:600">${tx.target}</span></p>
            <p>TOTAL AMOUNT: <span style="float:right; color:#10b981; font-weight:bold">${Math.abs(tx.amount).toFixed(2)} BDT</span></p>
            <p>STATUS: <span style="float:right; color:#10b981">SUCCESS</span></p>
            <p>DATE: <span style="float:right">${new Date(tx.date).toLocaleString()}</span></p>
        `;
        document.getElementById('receipt-details-view').classList.remove('hidden');
    }
}

function closeReceipt() {
    document.getElementById('receipt-modal').classList.add('hidden');
}

async function downloadReceipt() {
    const receiptCard = document.querySelector('.receipt-card');
    const buttons = document.getElementById('receipt-details-view').querySelectorAll('button');
    
    // Temporarily hide buttons for the screenshot
    buttons.forEach(btn => btn.style.visibility = 'hidden');

    try {
        const canvas = await html2canvas(receiptCard, {
            backgroundColor: state.theme === 'dark' ? '#050505' : '#ffffff',
            scale: 2, // Higher quality
            logging: false,
            useCORS: true
        });

        const image = canvas.toDataURL("image/png");
        const link = document.createElement('a');
        link.href = image;
        link.download = `BB_Receipt_${Date.now()}.png`;
        link.click();
        
        showToast("Receipt saved as Image", "success");
    } catch (error) {
        showToast("Failed to generate image", "error");
    } finally {
        buttons.forEach(btn => btn.style.visibility = 'visible');
    }
}

async function downloadQR() {
    const qrContainer = document.querySelector('.qr-display');
    try {
        const canvas = await html2canvas(qrContainer, {
            backgroundColor: '#ffffff',
            scale: 3,
            logging: false,
            useCORS: true
        });

        const image = canvas.toDataURL("image/png");
        const link = document.createElement('a');
        link.href = image;
        link.download = `BB_QR_Receipt_${state.lastTx.id}.png`;
        link.click();
        
        showToast("QR Code saved to Gallery", "success");
    } catch (error) {
        showToast("Failed to save QR", "error");
    }
}

function triggerErrorAnimation(selector) {
    const el = document.querySelector(selector);
    if (el) {
        el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 500);
    }
}

function openServicePage(type, title, icon) {
    activeTxType = type;
    document.getElementById('service-page-title').innerText = title;
    document.getElementById('service-page-icon').className = `fa-solid ${icon}`;
    
    // Clear previous inputs
    document.getElementById('svc-target').value = '';
    document.getElementById('svc-amount').value = '';
    document.getElementById('svc-pin').value = '';
    
    switchTab('service-detail');
}

function renderSubscriptions(filterText = '') {
    const container = document.getElementById('subscription-list');
    const noResults = document.getElementById('no-subs-msg');
    if (!container) return;
    container.innerHTML = '';

    const filtered = AVAILABLE_SUBS.filter(sub => 
        sub.name.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }

    filtered.forEach(sub => {
        const subRecord = state.user.subscriptions.find(s => s.name === sub.name);
        const isOwned = !!subRecord;
        const card = document.createElement('div');
        card.className = 'sub-card';
        card.innerHTML = `
            <i class="${sub.prefix} ${sub.icon}" style="color: ${sub.color}"></i>
            <span class="sub-name">${sub.name}</span>
            <span class="sub-price">${sub.price} BDT / Mo</span>
            ${isOwned ? `
                <div class="sub-status">Owned: ${subRecord.quantity} Mo</div>
                <div class="sub-actions">
                    <button class="sub-btn edit" onclick="modifySub('${sub.name}', ${sub.price}, 'add')">Add Month</button>
                    <button class="sub-btn remove" onclick="modifySub('${sub.name}', ${sub.price}, 'remove')" style="background: #ef4444; color: white; margin-top: 5px;">Cancel All</button>
                </div>
            ` : `
                <button class="sub-btn buy" onclick="modifySub('${sub.name}', ${sub.price}, 'buy')">Buy Subscription</button>
            `}
        `;
        container.appendChild(card);
    });
}

function filterSubscriptions(query) {
    renderSubscriptions(query);
}

function modifySub(name, price, action) {
    const subIndex = state.user.subscriptions.findIndex(s => s.name === name);
    
    if (action === 'buy' || action === 'add') {
        if (state.user.balance < price) return showToast("Insufficient Balance", "error");
        state.user.balance -= price;
        
        if (subIndex > -1) {
            state.user.subscriptions[subIndex].quantity += 1;
        } else {
            state.user.subscriptions.push({ name, quantity: 1 });
        }
        
        processTransaction({ type: 'SUBSCRIPTION', amount: -price, target: `${name} (${action === 'add' ? 'Extension' : 'New'})` });
        showToast(`${action === 'add' ? 'Extended' : 'Purchased'} ${name}`, "success");
    } else if (action === 'remove') {
        state.user.subscriptions.splice(subIndex, 1);
        showToast(`Cancelled ${name} subscription`, "success");
    }
    
    saveState();
    renderSubscriptions();
}

async function handleStandaloneSubmit(type) {
    const amount = parseFloat(document.getElementById(`${type}-amount`).value);
    const target = document.getElementById(`${type}-target`).value;
    const pin = document.getElementById(`${type}-pin`).value;

    if (!amount || amount <= 0 || !target || pin !== state.user.pin) {
        triggerErrorAnimation(`#${type}-page .service-form-container`);
        return showToast("Invalid details or PIN", "error");
    }

    if (type !== 'add' && state.user.balance < amount) return showToast("Insufficient Balance", "error");

    if (type === 'add') {
        state.user.balance += amount;
        triggerBalanceAnimation();
    }
    else state.user.balance -= amount;

    const txTypeMap = { 'send': 'Sent', 'add': 'Added', 'request': 'Requested' };
    await processTransaction({ type: txTypeMap[type], amount: type === 'add' ? amount : -amount, target });
    if (type === 'add') triggerBalanceAnimation();
    switchTab('home');
}

async function handleServiceSubmit() {
    const amount = parseFloat(document.getElementById('svc-amount').value);
    const target = document.getElementById('svc-target').value;
    const pin = document.getElementById('svc-pin').value;

    if (!amount || amount <= 0 || !target || pin !== state.user.pin) {
        triggerErrorAnimation('#service-detail-page .service-form-container');
        return showToast("Invalid details or PIN", "error");
    }

    if (state.user.balance < amount) return showToast("Insufficient Balance", "error");

    state.user.balance -= amount;
    await processTransaction({ type: activeTxType.toUpperCase(), amount: -amount, target });
    switchTab('home');
}

// --- TRANSACTION LOGIC ---
let activeTxType = "";

function openModal(type) {
    activeTxType = type;
    const overlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const label1 = document.getElementById('label-1');
    const feeBox = document.getElementById('fee-breakdown');
    const txFields = document.getElementById('transaction-fields');
    const profileFields = document.getElementById('profile-fields');
    const pinSection = document.getElementById('txn-pin-section');
    
    overlay.classList.remove('hidden');
    feeBox.classList.add('hidden');
    txFields.classList.remove('hidden');
    profileFields.classList.add('hidden');
    pinSection.classList.remove('hidden');
    
    switch(type) {
        case 'send': title.innerText = "Send Money"; label1.innerText = "Receiver Phone"; break;
        case 'add': title.innerText = "Add Money"; label1.innerText = "Account/Card No"; break;
        case 'bill': title.innerText = "Pay Bill"; label1.innerText = "Biller Account"; break;
        case 'recharge': title.innerText = "Mobile Recharge"; label1.innerText = "Phone Number"; break;
        case 'schedule': title.innerText = "Schedule Payment"; label1.innerText = "Recurrence (Daily/Monthly)"; break;
        case 'profile':
            title.innerText = "Edit Profile";
            txFields.classList.add('hidden');
            profileFields.classList.remove('hidden');
            pinSection.classList.remove('hidden'); // Used for PIN change
            document.getElementById('edit-name').value = state.user.name;
            document.getElementById('edit-phone').value = state.user.phone;
            break;
    }
}

document.getElementById('close-modal').onclick = () => document.getElementById('modal-overlay').classList.add('hidden');

document.getElementById('confirm-action-btn').onclick = async () => {
    if (activeTxType === 'profile') {
        const newName = document.getElementById('edit-name').value;
        const newPhone = document.getElementById('edit-phone').value;
        const newPin = document.getElementById('txn-pin').value;

        if (newName) state.user.name = newName;
        if (newPhone) state.user.phone = newPhone;
        if (newPin && newPin.length === 4) state.user.pin = newPin;

        saveState();
        renderDashboard();
        document.getElementById('modal-overlay').classList.add('hidden');
        return showToast("Profile Updated!", "success");
    }

    const amountInput = document.getElementById('amount-input');
    const amount = parseFloat(amountInput.value);
    const target = document.getElementById('target-input').value;
    
    if (!amount || amount <= 0 || !target) {
        triggerErrorAnimation('#modal-overlay .modal-card');
        return showToast("Invalid Input", "error");
    }
    
    let totalDeduction = amount;

    if (['send', 'cashout', 'bill'].includes(activeTxType) && state.user.balance < totalDeduction) {
        triggerErrorAnimation('#modal-overlay .modal-card');
        return showToast("Insufficient Balance", "error");
    }

    if (activeTxType === 'add') {
        state.user.balance += amount;
        triggerBalanceAnimation();
    }
    else {
        state.user.balance -= totalDeduction;
        state.user.points = (state.user.points || 0) + Math.floor(amount / 100); // Reward points
    }

    processTransaction({
        type: activeTxType === 'send' ? 'Sent' : activeTxType.charAt(0).toUpperCase() + activeTxType.slice(1),
        amount: activeTxType === 'add' ? amount : -totalDeduction,
        target: target
    });
    if (activeTxType === 'add') triggerBalanceAnimation();
};

function triggerBalanceAnimation() {
    const card = document.querySelector('.balance-card');
    if (card) {
        card.classList.add('animate-glow');
        setTimeout(() => {
            card.classList.remove('animate-glow');
        }, 1000);
    }
}

function sendChatMessage() {
    const input = document.getElementById('ai-input');
    const cmd = input.value.toLowerCase();
    const box = document.getElementById('chat-messages');
    
    box.innerHTML += `<div class="msg user">${input.value}</div>`;
    
    let reply = "I'm sorry, I don't understand. Try 'balance'.";
    if (cmd.includes('balance')) reply = `Your balance is ${state.user.balance} BDT.`;
    if (cmd.includes('spending')) reply = "You've spent 4,200 BDT this month.";

    setTimeout(() => {
        box.innerHTML += `<div class="msg bot">${reply}</div>`;
        box.scrollTop = box.scrollHeight;
    }, 500);
    input.value = '';
}
// --- NAVIGATION ---
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const pageId = item.getAttribute('data-page');
            switchTab(pageId);
        });
    });

    document.getElementById('toggle-balance').onclick = () => {
        state.isBalanceVisible = !state.isBalanceVisible;
        renderDashboard();
    };

    document.getElementById('dark-mode-toggle').onclick = () => {
        document.body.classList.toggle('dark-mode');
        state.theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        saveState();
        const icon = document.querySelector('#dark-mode-toggle i');
        icon.className = document.body.classList.contains('dark-mode') ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    };

    document.getElementById('logout-btn').onclick = () => location.reload();
}

function switchTab(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    const targetPage = document.getElementById(`${pageId}-page`);
    const targetNav = document.querySelector(`[data-page="${pageId}"]`);
    
    if (targetPage) targetPage.classList.add('active');
    if (targetNav) targetNav.classList.add('active');
    
    if (pageId === 'loan') renderLoanPage();
    if (pageId === 'crypto') renderCryptoPage();
    if (pageId === 'history') renderHistory();
    if (pageId === 'subscription') renderSubscriptions();
    if (pageId === 'tickets') {
        document.getElementById('ticket-category-filter').classList.add('hidden');
        document.getElementById('ticket-items-container').innerHTML = '';
    }
    if (pageId === 'home') renderDashboard();
}

function renderHistory() {
    const list = document.getElementById('full-tx-list');
    list.innerHTML = '';
    state.transactions.forEach(tx => list.appendChild(createTxElement(tx)));
}

// --- UTILS ---
function showToast(msg, type) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.style.background = type === 'success' ? 'var(--accent)' : '#ef4444';
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

function initClock() {
    setInterval(() => {
        const now = new Date();
        document.getElementById('live-clock').innerText = now.toLocaleTimeString();
    }, 1000);
}

function showQR() {
    showToast("Scanning... Camera initialized", "success");
}

function toggleCurrency() {
    state.user.currency = state.user.currency === "BDT" ? "USD" : "BDT";
    renderDashboard();
    showToast(`Currency switched to ${state.user.currency}`, "success");
}

// --- CANVAS ANALYTICS ---
function renderAnalytics() {
    const canvas = document.getElementById('spendingChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = [40, 60, 30, 85, 45, 70]; // Mock data
    const barWidth = 35;
    const gap = 15;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    data.forEach((val, i) => { // Iterate over data points
        ctx.fillStyle = i === 3 ? '#059669' : '#e2e8f0'; // Use new primary color for highlight
        const h = (val / 100) * canvas.height;
        ctx.beginPath();
        ctx.roundRect(i * (barWidth + gap) + 10, canvas.height - h, barWidth, h, 10);
        ctx.fill();
    });
}
