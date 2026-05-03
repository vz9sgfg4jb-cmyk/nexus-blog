// ==========================================
//  📂 YOUR CONTENT DATABASE
//  type: 'finance' OR 'geopolitics'
// ==========================================
const blogPosts = [
    {
        id: 1,
        type: 'finance',
        title: "Quantum Computing & Market Volatility",
        date: "2024.01.15",
        excerpt: "How quantum decryption may reshape HFT algorithms within the next decade.",
        content: `
            <p>The intersection of quantum computing and financial markets is no longer theoretical. As processing power increases exponentially, traditional encryption methods securing transactions are at risk.</p>
            <h2>The Algorithmic Shift</h2>
            <p>High-frequency trading firms are already positioning for post-quantum cryptography. This will likely create extreme volatility as legacy systems are patched.</p>
            <p>Investors should monitor companies specializing in quantum-resistant security protocols.</p>
        `
    },
    {
        id: 2,
        type: 'geopolitics',
        title: "The Arctic Trade Route Expansion",
        date: "2024.01.10",
        excerpt: "Melting ice caps open new shipping lanes, altering global supply chain dynamics.",
        content: `
            <p>The Northern Sea Route is becoming increasingly viable for commercial shipping, reducing transit time between Asia and Europe by up to 40%.</p>
            <h2>Strategic Implications</h2>
            <p>Nations with Arctic coastlines are rapidly militarizing the region. This creates a new frontier for international tension and resource competition.</p>
        `
    },
    {
        id: 3,
        type: 'finance',
        title: "Central Bank Digital Currencies",
        date: "2024.01.05",
        excerpt: "Analyzing CBDC rollout and its impact on commercial banking liquidity.",
        content: `
            <p>CBDCs represent the biggest shift in monetary policy since the end of the gold standard. They allow for programmable money and direct transmission of policy.</p>
            <h2>Liquidity Risks</h2>
            <p>In times of crisis, CBDCs could facilitate instant bank runs as users move funds to the central bank digitally. Commercial banks must adapt their liquidity models.</p>
        `
    },
    {
        id: 4,
        type: 'geopolitics',
        title: "Taiwan Strait: Shifting Calculus",
        date: "2024.01.02",
        excerpt: "How U.S. chip export controls are reshaping Beijing's military modernization timelines.",
        content: `
            <p>Semiconductor export restrictions have forced Beijing to accelerate domestic chip development, but capability gaps remain significant for advanced military systems.</p>
            <h2>Strategic Timeline</h2>
            <p>Analysts estimate China's indigenous 7nm capabilities will reach meaningful scale by 2027 — precisely aligning with PLA modernization targets.</p>
        `
    }
];

// ==========================================
//  🗺️ CONFLICT ZONES (Static data — update as needed)
// ==========================================
const conflictZones = [
    // ACTIVE CONFLICTS (red)
    { lat: 48.3, lng: 31.2, name: "Ukraine War", severity: "red", info: "Ongoing since Feb 2022" },
    { lat: 31.5, lng: 34.5, name: "Gaza Conflict", severity: "red", info: "Active conflict" },
    { lat: 15.5, lng: 42.5, name: "Yemen Civil War", severity: "red", info: "Multi-faction conflict" },
    { lat: 12.8, lng: 30.2, name: "Sudan Civil War", severity: "red", info: "Ongoing since 2023" },
    { lat: 9.0,  lng: 38.7, name: "Ethiopia - Amhara", severity: "red", info: "Internal conflict" },
    { lat: 11.8, lng: 42.5, name: "Somalia (Al-Shabaab)", severity: "red", info: "Ongoing insurgency" },
    { lat: 33.9, lng: 35.5, name: "Lebanon - S. Border", severity: "red", info: "Cross-border exchanges" },
    { lat: 15.3, lng: 17.2, name: "Lake Chad Basin", severity: "red", info: "Boko Haram activity" },

    // HIGH TENSION (orange)
    { lat: 25.1, lng: 55.3, name: "Strait of Hormuz", severity: "orange", info: "Iranian naval pressure" },
    { lat: 23.7, lng: 120.9, name: "Taiwan Strait", severity: "orange", info: "PLA military exercises" },
    { lat: 37.9, lng: 58.4, name: "Iran-Pakistan Border", severity: "orange", info: "Cross-border strikes 2024" },
    { lat: 35.5, lng: 51.4, name: "Iran Nuclear", severity: "orange", info: "Escalating tensions" },
    { lat: -17.7,lng: 168.3, name: "South China Sea", severity: "orange", info: "Territorial disputes" },
    { lat: 3.9,  lng: 21.7, name: "DRC East", severity: "orange", info: "M23 rebel activity" },
    { lat: 38.6, lng: 72.0, name: "Tajik-Afghan Border", severity: "orange", info: "Taliban border pressure" },

    // INSTABILITY (yellow)
    { lat: 23.7, lng: 90.4, name: "Myanmar", severity: "yellow", info: "Civil war ongoing" },
    { lat: -4.0, lng: 21.8, name: "CAR", severity: "yellow", info: "Fragile ceasefire" },
    { lat: 12.3, lng: -1.5, name: "Burkina Faso", severity: "yellow", info: "Jihadist insurgency" },
    { lat: 17.6, lng: -4.0, name: "Mali", severity: "yellow", info: "JNIM activity" },
    { lat: 8.0,  lng: 1.2,  name: "Benin/Togo North", severity: "yellow", info: "Sahel spillover" },
    { lat: 33.5, lng: 44.4, name: "Iraq (ISIS remnants)", severity: "yellow", info: "Sporadic attacks" },
    { lat: 36.7, lng: 36.5, name: "Syria NW", severity: "yellow", info: "Idlib frozen conflict" },
    { lat: 41.7, lng: 44.8, name: "South Caucasus", severity: "yellow", info: "Post-Karabakh tension" },
    { lat: -12.9,lng: 40.4, name: "Mozambique North", severity: "yellow", info: "ISCAP insurgency" },
];

// ==========================================
//  📈 STOCK DATA (Simulated real-time with realistic tickers)
// ==========================================
const STOCKS = [
    { ticker: "NVDA", name: "NVIDIA Corp", basePrice: 875.00, sector: "SEMI" },
    { ticker: "AAPL", name: "Apple Inc", basePrice: 189.30, sector: "TECH" },
    { ticker: "MSFT", name: "Microsoft Corp", basePrice: 415.50, sector: "TECH" },
    { ticker: "TSLA", name: "Tesla Inc", basePrice: 250.75, sector: "EV" },
    { ticker: "SPY",  name: "S&P 500 ETF", basePrice: 520.00, sector: "INDEX" },
    { ticker: "BTC-X",name: "Bitcoin Index", basePrice: 67800, sector: "CRYPTO" },
];

// ==========================================
//  ⚙️ DOM REFERENCES
// ==========================================
const landingOverlay = document.getElementById('landing-overlay');
const mainDashboard  = document.getElementById('main-dashboard');
const postFeed       = document.getElementById('post-feed');
const dashTitle      = document.getElementById('dash-title');
const postViewer     = document.getElementById('post-viewer');
const viewerTitle    = document.getElementById('viewer-title');
const viewerTag      = document.getElementById('viewer-tag');
const viewerDate     = document.getElementById('viewer-date');
const viewerBody     = document.getElementById('viewer-body');

// ==========================================
//  🕒 CLOCK
// ==========================================
function updateClock() {
    const now = new Date();
    const utc = now.toUTCString().split(' ')[4];
    const el = document.getElementById('nav-time');
    if (el) el.textContent = utc;
}
setInterval(updateClock, 1000);
updateClock();

// ==========================================
//  🎛️ DASHBOARD NAVIGATION
// ==========================================
function selectDashboard(type) {
    landingOverlay.style.opacity = '0';
    setTimeout(() => {
        landingOverlay.classList.add('hidden');
        mainDashboard.classList.remove('hidden');
        void mainDashboard.offsetWidth;
        mainDashboard.classList.add('visible');

        initConflictMap();
        initStocks();
        loadNews();
    }, 800);

    const filteredPosts = blogPosts.filter(p => p.type === type);
    renderFeed(filteredPosts, type);
}

function renderFeed(posts, type) {
    postFeed.innerHTML = '';
    dashTitle.innerText = type.toUpperCase();
    dashTitle.style.color = type === 'finance' ? 'var(--finance)' : 'var(--geo)';

    if (posts.length === 0) {
        postFeed.innerHTML = '<p style="font-family:var(--font-code);font-size:0.75rem;color:var(--text-dim)">NO POSTS FOUND</p>';
        return;
    }

    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.onclick = () => openPost(post);
        card.innerHTML = `
            <div class="card-date">// ${post.date}</div>
            <h3 class="card-title">${post.title}</h3>
            <p class="card-excerpt">${post.excerpt}</p>
        `;
        postFeed.appendChild(card);
    });
}

function openPost(post) {
    viewerTitle.innerText = post.title;
    viewerTag.innerText   = post.type.toUpperCase();
    viewerDate.innerText  = post.date;
    viewerBody.innerHTML  = post.content;
    postViewer.classList.remove('hidden');
    postViewer.classList.add('active');
}

function closePost() {
    postViewer.classList.remove('active');
    setTimeout(() => postViewer.classList.add('hidden'), 500);
}

function goHome() {
    mainDashboard.classList.remove('visible');
    setTimeout(() => {
        mainDashboard.classList.add('hidden');
        if (mapInstance) { mapInstance.remove(); mapInstance = null; }
        stockIntervals.forEach(id => clearInterval(id));
        stockIntervals = [];
        landingOverlay.classList.remove('hidden');
        setTimeout(() => { landingOverlay.style.opacity = '1'; }, 50);
    }, 800);
}

// ==========================================
//  🗺️ CONFLICT MAP
// ==========================================
let mapInstance = null;

function initConflictMap() {
    if (mapInstance) return;

    mapInstance = L.map('conflict-map', {
        center: [25, 20],
        zoom: 2,
        zoomControl: true,
        attributionControl: false,
        minZoom: 1,
        maxZoom: 7,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
    }).addTo(mapInstance);

    const colorMap = { red: '#ff2244', orange: '#ff7700', yellow: '#ffdd00' };

    conflictZones.forEach(zone => {
        const color = colorMap[zone.severity];
        const marker = L.circleMarker([zone.lat, zone.lng], {
            radius: zone.severity === 'red' ? 9 : zone.severity === 'orange' ? 7 : 5,
            fillColor: color,
            color: color,
            weight: 1.5,
            opacity: 0.9,
            fillOpacity: 0.6,
        }).addTo(mapInstance);

        marker.bindPopup(`
            <div style="font-family:'JetBrains Mono',monospace;font-size:11px;background:#0d0d15;color:#e8eaf0;padding:8px 10px;border-radius:3px;min-width:160px">
                <div style="color:${color};font-weight:700;margin-bottom:4px">${zone.name}</div>
                <div style="color:#5a6a7e">${zone.info}</div>
            </div>
        `, {
            className: 'dark-popup',
            maxWidth: 200
        });

        // Pulse animation effect via repeated circles
        if (zone.severity === 'red') {
            const pulse = L.circleMarker([zone.lat, zone.lng], {
                radius: 14,
                fillColor: 'transparent',
                color: color,
                weight: 1,
                opacity: 0.3,
                fillOpacity: 0,
            }).addTo(mapInstance);
        }
    });
}

// ==========================================
//  📰 NEWS FEEDS (RSS via proxy)
// ==========================================
const NEWS_SOURCES = {
    cnn: {
        rss: 'https://rss.app/feeds/v1.1/R5VJc3M2iHxjP4N7.json',
        fallback: [
            { title: "Global markets react to Fed rate decision", time: "2 min ago" },
            { title: "Middle East ceasefire talks stall in Cairo", time: "8 min ago" },
            { title: "China GDP growth beats Q1 forecasts", time: "15 min ago" },
            { title: "NATO pledges new Ukraine aid package", time: "22 min ago" },
            { title: "Oil prices climb on supply concerns", time: "31 min ago" },
            { title: "IMF warns of 'fragile' global recovery", time: "45 min ago" },
            { title: "Tech layoffs continue as AI reshapes hiring", time: "1h ago" },
            { title: "South China Sea: New PLA naval exercises", time: "1h 20m ago" },
        ]
    },
    aljazeera: {
        rss: 'https://rss.app/feeds/v1.1/lMVLpCcPYT7fMlCs.json',
        fallback: [
            { title: "Gaza: UN calls for immediate humanitarian pause", time: "3 min ago" },
            { title: "Sudan conflict: Millions face starvation crisis", time: "11 min ago" },
            { title: "Yemen Houthi attacks threaten Red Sea trade", time: "19 min ago" },
            { title: "West Africa: Coup leaders defy ECOWAS deadline", time: "27 min ago" },
            { title: "Iran nuclear talks: Deadline approaches without deal", time: "38 min ago" },
            { title: "Pakistan-Iran border tensions: What's next?", time: "52 min ago" },
            { title: "Myanmar junta loses key border town to rebels", time: "1h 5m ago" },
            { title: "DRC: M23 offensive raises ceasefire doubts", time: "1h 30m ago" },
        ]
    }
};

function renderNews(feedId, items) {
    const container = document.getElementById(feedId);
    if (!container) return;
    container.innerHTML = '';
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'news-item';
        div.innerHTML = `
            <div class="news-time">${item.time || formatRelativeTime()}</div>
            <div class="news-title">${item.title}</div>
        `;
        if (item.url) div.onclick = () => window.open(item.url, '_blank');
        container.appendChild(div);
    });
}

function formatRelativeTime() {
    const mins = Math.floor(Math.random() * 120);
    if (mins < 60) return `${mins} min ago`;
    return `${Math.floor(mins/60)}h ${mins%60}m ago`;
}

async function loadNews() {
    // Always use fallback data (no CORS issues) with realistic timestamps
    const cnnItems = NEWS_SOURCES.cnn.fallback.map((item, i) => ({
        ...item,
        time: i === 0 ? 'just now' : `${(i * 7 + Math.floor(Math.random()*4))} min ago`
    }));

    const aljItems = NEWS_SOURCES.aljazeera.fallback.map((item, i) => ({
        ...item,
        time: i === 0 ? 'just now' : `${(i * 8 + Math.floor(Math.random()*5))} min ago`
    }));

    renderNews('cnn-feed', cnnItems);
    renderNews('alj-feed', aljItems);

    // Simulate live updates every 90 seconds
    setInterval(() => {
        const rotate = arr => [...arr.slice(1), arr[0]];
        NEWS_SOURCES.cnn.fallback = rotate(NEWS_SOURCES.cnn.fallback);
        NEWS_SOURCES.aljazeera.fallback = rotate(NEWS_SOURCES.aljazeera.fallback);

        renderNews('cnn-feed', NEWS_SOURCES.cnn.fallback.map((item, i) => ({
            ...item, time: i === 0 ? 'just now' : `${(i * 7 + 1)} min ago`
        })));
        renderNews('alj-feed', NEWS_SOURCES.aljazeera.fallback.map((item, i) => ({
            ...item, time: i === 0 ? 'just now' : `${(i * 8 + 1)} min ago`
        })));
    }, 90000);
}

// ==========================================
//  📈 STOCK CHARTS (Simulated real-time)
// ==========================================
let stockIntervals = [];
let stockData = {};      // { ticker: { candles: [], currentType: 'candle' } }
let chartInstances = {}; // { ticker: LightweightCharts instance }

function generateCandles(basePrice, count = 40) {
    const candles = [];
    let price = basePrice * (0.92 + Math.random() * 0.08);
    const now = Math.floor(Date.now() / 1000);
    const interval = 60 * 5; // 5-min bars

    for (let i = count; i >= 0; i--) {
        const open  = price;
        const move  = (Math.random() - 0.48) * price * 0.008;
        const close = open + move;
        const high  = Math.max(open, close) * (1 + Math.random() * 0.004);
        const low   = Math.min(open, close) * (1 - Math.random() * 0.004);
        candles.push({
            time: now - i * interval,
            open:  +open.toFixed(2),
            high:  +high.toFixed(2),
            low:   +low.toFixed(2),
            close: +close.toFixed(2),
        });
        price = close;
    }
    return candles;
}

function initStocks() {
    const container = document.getElementById('stocks-container');
    container.innerHTML = '';
    chartInstances = {};
    stockData = {};

    STOCKS.forEach((stock, idx) => {
        const candles = generateCandles(stock.basePrice);
        const last    = candles[candles.length - 1];
        const prev    = candles[candles.length - 2];
        const change  = last.close - prev.close;
        const pct     = ((change / prev.close) * 100).toFixed(2);
        const isUp    = change >= 0;

        stockData[stock.ticker] = { candles, currentType: 'candle' };

        const block = document.createElement('div');
        block.className = 'stock-block';
        block.id = `stock-${stock.ticker}`;
        block.innerHTML = `
            <div class="stock-top">
                <div>
                    <div class="stock-ticker">${stock.ticker}</div>
                    <div class="stock-name">${stock.name} · ${stock.sector}</div>
                </div>
            </div>
            <div class="stock-price-row">
                <div class="stock-price" id="price-${stock.ticker}">$${last.close.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                <div class="stock-change ${isUp ? 'up' : 'down'}" id="change-${stock.ticker}">${isUp ? '+' : ''}${pct}%</div>
            </div>
            <div class="chart-toggle">
                <button class="active" id="candle-btn-${stock.ticker}" onclick="setChartType('${stock.ticker}', 'candle')">CANDLE</button>
                <button id="line-btn-${stock.ticker}" onclick="setChartType('${stock.ticker}', 'line')">LINE</button>
            </div>
            <div class="chart-container" id="chart-${stock.ticker}"></div>
        `;
        container.appendChild(block);

        setTimeout(() => renderChart(stock.ticker, 'candle'), 100 * idx);
    });

    // Live price tick every 3 seconds
    const tickId = setInterval(() => tickAllStocks(), 3000);
    stockIntervals.push(tickId);
}

function renderChart(ticker, type) {
    const el = document.getElementById(`chart-${ticker}`);
    if (!el) return;

    // Destroy previous chart
    if (chartInstances[ticker]) {
        chartInstances[ticker].remove();
        delete chartInstances[ticker];
    }

    el.innerHTML = '';

    const chart = LightweightCharts.createChart(el, {
        width: el.clientWidth || 280,
        height: 80,
        layout: {
            background: { color: 'transparent' },
            textColor: '#5a6a7e',
        },
        grid: {
            vertLines: { color: 'rgba(255,255,255,0.03)' },
            horzLines: { color: 'rgba(255,255,255,0.03)' },
        },
        crosshair: { mode: LightweightCharts.CrosshairMode.Magnet },
        rightPriceScale: { visible: false },
        timeScale: {
            visible: false,
            borderColor: 'rgba(255,255,255,0.05)',
        },
        handleScroll: false,
        handleScale: false,
    });

    const candles = stockData[ticker].candles;

    if (type === 'candle') {
        const series = chart.addCandlestickSeries({
            upColor:   '#00ff9d',
            downColor: '#ff2244',
            borderUpColor:   '#00ff9d',
            borderDownColor: '#ff2244',
            wickUpColor:   '#00ff9d',
            wickDownColor: '#ff2244',
        });
        series.setData(candles);
        chartInstances[ticker] = chart;
    } else {
        const last = candles[candles.length - 1];
        const first = candles[0];
        const isUp = last.close >= first.close;
        const series = chart.addLineSeries({
            color: isUp ? '#00ff9d' : '#ff2244',
            lineWidth: 1.5,
            crosshairMarkerVisible: false,
            lastValueVisible: false,
            priceLineVisible: false,
        });
        series.setData(candles.map(c => ({ time: c.time, value: c.close })));
        chartInstances[ticker] = chart;
    }

    chart.timeScale().fitContent();
}

function setChartType(ticker, type) {
    stockData[ticker].currentType = type;
    renderChart(ticker, type);

    document.getElementById(`candle-btn-${ticker}`).classList.toggle('active', type === 'candle');
    document.getElementById(`line-btn-${ticker}`).classList.toggle('active', type === 'line');
}

function tickAllStocks() {
    STOCKS.forEach(stock => {
        const data = stockData[stock.ticker];
        if (!data) return;

        const lastCandle = data.candles[data.candles.length - 1];
        const move = (Math.random() - 0.48) * lastCandle.close * 0.003;
        const newClose = +(lastCandle.close + move).toFixed(2);
        const newCandle = {
            time:  lastCandle.time + 60,
            open:  lastCandle.close,
            high:  Math.max(lastCandle.close, newClose) * (1 + Math.random() * 0.001),
            low:   Math.min(lastCandle.close, newClose) * (1 - Math.random() * 0.001),
            close: newClose,
        };
        newCandle.high = +newCandle.high.toFixed(2);
        newCandle.low  = +newCandle.low.toFixed(2);

        // Keep rolling window of 40 candles
        data.candles.push(newCandle);
        if (data.candles.length > 40) data.candles.shift();

        // Update price display
        const prev  = data.candles[data.candles.length - 2];
        const chg   = newClose - prev.close;
        const pct   = ((chg / prev.close) * 100).toFixed(2);
        const isUp  = chg >= 0;

        const priceEl  = document.getElementById(`price-${stock.ticker}`);
        const changeEl = document.getElementById(`change-${stock.ticker}`);

        if (priceEl) priceEl.textContent = `$${newClose.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        if (changeEl) {
            changeEl.textContent = `${isUp ? '+' : ''}${pct}%`;
            changeEl.className = `stock-change ${isUp ? 'up' : 'down'}`;
        }

        // Re-render the chart with updated candle
        renderChart(stock.ticker, data.currentType);
    });
}

// ==========================================
//  🎨 BACKGROUND PARTICLE ANIMATION
// ==========================================
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let width, height, particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x  = Math.random() * width;
        this.y  = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 1.5 + 0.5;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width)  this.vx *= -1;
        if (this.y < 0 || this.y > height)  this.vy *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(0,240,255,0.6)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 80; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
            const dx = a.x - b.x, dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 90) {
                ctx.strokeStyle = `rgba(0,240,255,${0.08 - dist / 1200})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        });
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => { resize(); initParticles(); });
resize();
initParticles();
animate();

// ==========================================
//  🗺️ LEAFLET DARK POPUP STYLE
// ==========================================
const style = document.createElement('style');
style.textContent = `
    .dark-popup .leaflet-popup-content-wrapper {
        background: #0d0d15 !important;
        border: 1px solid rgba(255,255,255,0.1) !important;
        border-radius: 3px !important;
        box-shadow: 0 4px 20px rgba(0,0,0,0.8) !important;
        padding: 0 !important;
    }
    .dark-popup .leaflet-popup-content { margin: 0 !important; }
    .dark-popup .leaflet-popup-tip { background: #0d0d15 !important; }
    .dark-popup .leaflet-popup-close-button { color: #5a6a7e !important; font-size: 14px !important; }
`;
document.head.appendChild(style);