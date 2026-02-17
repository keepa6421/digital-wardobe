// DOM Elements
const wardrobeGrid = document.getElementById('wardrobe-grid');
const addModal = document.getElementById('add-item-modal');
const openModalBtn = document.getElementById('open-add-modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const navBtns = document.querySelectorAll('.nav-btn');
const togglePlannerBtn = document.getElementById('toggle-planner');
const closePlannerBtn = document.getElementById('close-planner');
const plannerPanel = document.getElementById('outfit-planner');
const outfitCanvas = document.getElementById('outfit-canvas');
const outfitCount = document.getElementById('outfit-count');
const searchInput = document.getElementById('search-input');
const itemForm = document.getElementById('add-item-form');

const wardrobeView = document.getElementById('wardrobe-view');
const outfitsView = document.getElementById('outfits-view');
const outfitsGrid = document.getElementById('outfits-grid');

const imageSourceType = document.getElementById('image-source-type');
const urlInputGroup = document.getElementById('url-input-group');
const fileInputGroup = document.getElementById('file-input-group');
const itemImageUrl = document.getElementById('item-image-url');
const itemImageFile = document.getElementById('item-image-file');

// Initial Collection (35 Items Categorized)
const localAssets = [
    // TOPS (9)
    { id: 101, name: 'Pink Floral Bell Sleeve', category: 'tops', image: 'clothes/a (1).jpg', tags: ['floral', 'feminine', 'bright', 'chic'] },
    { id: 102, name: 'Made to Bloom Tee', category: 'tops', image: 'clothes/a (8).jpg', tags: ['graphic', 'casual', 'bright', 'feminine'] },
    { id: 103, name: 'Vintage Italia Ringer', category: 'tops', image: 'clothes/a (9).jpg', tags: ['vintage', 'casual', 'retro', 'street'] },
    { id: 104, name: 'Onyx Lace Trim Top', category: 'tops', image: 'clothes/a (10).jpg', tags: ['dark', 'chic', 'lace', 'elegant'] },
    { id: 105, name: 'H&M Corset Top', category: 'tops', image: "clothes/Dames Tops _ Corset, Cropped, Body's & T-Shirts _ H&M NL.jpg", tags: ['chic', 'elegant', 'modern', 'brunch'] },
    { id: 106, name: 'Purple Henley', category: 'tops', image: 'clothes/Purple Abercrombie and Fitch henley.jpg', tags: ['casual', 'minimal', 'basics'] },
    { id: 107, name: 'Graphic Letter Tee', category: 'tops', image: "clothes/RoseSeek Women's Graphic Letter Tee Crew Neck Drop Shoulder Trendy Summer T Shirt Short Sleeve Vintage Car Print Top.jpg", tags: ['graphic', 'street', 'vintage', 'casual'] },
    { id: 108, name: 'Strawberry Cardigan', category: 'tops', image: "clothes/Womens Kawaii Strawberry Knit Cropped Sweater Cute Cardigan Aesthetic for Teen Girls Floral Y2k Korean School Uniform Jacket.jpg", tags: ['aesthetic', 'sweet', 'bright', 'knit'] },
    { id: 109, name: 'Cherries Tee', category: 'tops', image: 'clothes/download (2).jpg', tags: ['graphic', 'sweet', 'casual', 'white'] },

    // BOTTOMS (6)
    { id: 201, name: 'Deep Blue Wide Leg', category: 'bottoms', image: 'clothes/a (5).jpg', tags: ['denim', 'chic', 'basics', 'clean'] },
    { id: 202, name: 'Indigo Classic Straight', category: 'bottoms', image: 'clothes/a (6).jpg', tags: ['denim', 'basics', 'minimal', 'classic'] },
    { id: 203, name: 'Bleached Denim Flares', category: 'bottoms', image: 'clothes/a (7).jpg', tags: ['denim', 'vintage', 'bright', 'retro'] },
    { id: 204, name: 'Cider Bow Jeans', category: 'bottoms', image: 'clothes/CIDER Baggy Jeans for Women High Waisted Wide Straight Leg Bow Jeans Denim Pants.jpg', tags: ['chic', 'feminine', 'denim', 'bow'] },
    { id: 205, name: 'Edikted Sweatpants', category: 'bottoms', image: 'clothes/EDIKTED Autumn Cotton Blend Sweatpants in Navy at Nordstrom, Size X-Large.jpg', tags: ['casual', 'sporty', 'comfy', 'minimal'] },
    { id: 206, name: 'Washed Baggy Jeans', category: 'bottoms', image: 'clothes/Verwaschene Baggy-Jeans mit hoher Taille und weiter Passform.jpg', tags: ['street', 'denim', 'casual', 'modern'] },

    // OUTERWEAR (4)
    { id: 301, name: 'British Cyclist Leather', category: 'outerwear', image: 'clothes/1950s British cyclist leather__This beautiful jacket and other exclusive vintage pieces will be available this Friday__thepuregarb_com ♻️.jpg', tags: ['leather', 'vintage', 'classic', 'chic', 'dark'] },
    { id: 302, name: 'Vegan Leather Jumper', category: 'outerwear', image: 'clothes/Oversized Vegan Leather Jumper Black.jpg', tags: ['leather', 'modern', 'street', 'dark'] },
    { id: 303, name: 'Suede Moto Jacket', category: 'outerwear', image: "clothes/Women's The Vegan Suede Moto _ Women's Coats & Jackets _ Abercrombie_com.jpg", tags: ['chic', 'brown', 'suede', 'classic'] },
    { id: 304, name: 'Maroon Leather Moto', category: 'outerwear', image: 'clothes/download (3).jpg', tags: ['leather', 'dark', 'chic', 'elegant'] },

    // SHOES (7)
    { id: 401, name: 'Blush Bow Mules', category: 'shoes', image: 'clothes/a (2).jpg', tags: ['chic', 'feminine', 'bright', 'elegant'] },
    { id: 402, name: 'Platform Grunge Boots', category: 'shoes', image: 'clothes/a (3).jpg', tags: ['dark', 'grunge', 'street', 'boots'] },
    { id: 403, name: 'Everyday White Sneakers', category: 'shoes', image: 'clothes/a (4).jpg', tags: ['casual', 'basics', 'minimal', 'clean'] },
    { id: 404, name: 'Chanel Ballet Flats', category: 'shoes', image: 'clothes/Chanel ballet flats🩰.jpg', tags: ['chic', 'elegant', 'classic', 'luxury'] },
    { id: 405, name: 'Malinn Heels', category: 'shoes', image: 'clothes/Malinn White and Pink High Heel Sandal Heels _ Lulus.jpg', tags: ['elegant', 'chic', 'bright', 'formal'] },
    { id: 406, name: 'Maroon Sambas', category: 'shoes', image: 'clothes/Maroon Sambas OG ✨.jpg', tags: ['street', 'casual', 'retro', 'modern'] },
    { id: 407, name: 'High Heels Selection', category: 'shoes', image: 'clothes/These 7 In-Demand High Heels Are Dominating This Year.jpg', tags: ['formal', 'elegant', 'chic', 'luxury'] },

    // ACCESSORIES (9)
    { id: 501, name: 'Flower Claw Clips', category: 'accessories', image: 'clothes/Flower claw clips.jpg', tags: ['feminine', 'bright', 'casual', 'sweet'] },
    { id: 502, name: 'Tortoise Sunglasses', category: 'accessories', image: 'clothes/QUAY Unisex Aura Points 35mm Round Sunglasses - Neutral Tortoise_Brown.jpg', tags: ['chic', 'retro', 'minimal', 'classic'] },
    { id: 503, name: 'SL BE Tote', category: 'accessories', image: 'clothes/Saint Laurent Le 5 À 7 Bea Textured-leather Tote - Brown.jpg', tags: ['luxury', 'brown', 'chic', 'clean'] },
    { id: 504, name: 'Gold Watch', category: 'accessories', image: "clothes/Women's Vintage Gold Bracelet Watch.jpg", tags: ['luxury', 'gold', 'classic', 'elegant'] },
    { id: 505, name: 'Coach Bag', category: 'accessories', image: 'clothes/coach bag!.jpg', tags: ['chic', 'luxury', 'modern', 'clean'] },
    { id: 506, name: 'Floral Necklace', category: 'accessories', image: 'clothes/_☆save & follow☆_.jpg', tags: ['feminine', 'sweet', 'floral', 'luxury'] },
    { id: 507, name: 'White Bow Bag', category: 'accessories', image: 'clothes/download.jpg', tags: ['feminine', 'bright', 'chic', 'bow'] },
    { id: 508, name: 'Pearl Necklace', category: 'accessories', image: 'clothes/✨.jpg', tags: ['luxury', 'classic', 'elegant', 'white'] },
    { id: 509, name: 'Kate Spade Bag', category: 'accessories', image: 'clothes/download (1).jpg', tags: ['chic', 'vintage', 'brown', 'minimal'] }
];

// State
let storedItems = JSON.parse(localStorage.getItem('wardrobe')) || [];
// Merge local assets with stored items, avoiding duplicates
let items = [...localAssets];
storedItems.forEach(storedItem => {
    if (!items.some(localItem => localItem.id === storedItem.id)) {
        items.push(storedItem);
    }
});

let savedOutfits = JSON.parse(localStorage.getItem('outfits')) || [];
let currentOutfit = [];
let activeFilter = 'all';
let currentView = 'wardrobe';

// Functions
function saveToLocal() {
    localStorage.setItem('wardrobe', JSON.stringify(items));
    localStorage.setItem('outfits', JSON.stringify(savedOutfits));
}

function renderWardrobe(filter = activeFilter, searchTerm = '') {
    wardrobeGrid.innerHTML = '';

    const filteredItems = items.filter(item => {
        const matchesType = filter === 'all' || item.category === filter;
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesType && matchesSearch;
    });

    if (filteredItems.length === 0) {
        wardrobeGrid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <p>Your vault is waiting for its next piece.</p>
            </div>
        `;
        return;
    }

    filteredItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'clothing-card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <div class="image-container">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="card-actions">
                    <button class="action-btn" title="Add to Curation" onclick="addToOutfit(${item.id})"><i class="fa-solid fa-plus"></i></button>
                    <button class="action-btn" title="Remove from Vault" onclick="removeItem(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </div>
            <div class="item-info">
                <h4>${item.name}</h4>
                <div class="item-meta">
                    <span class="category-tag">${item.category}</span>
                </div>
            </div>
        `;
        wardrobeGrid.appendChild(card);
    });
}

function renderSavedOutfits(searchTerm = '') {
    outfitsGrid.innerHTML = '';

    const filteredOutfits = savedOutfits.filter(outfit => {
        return (outfit.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    });

    if (filteredOutfits.length === 0) {
        if (savedOutfits.length === 0) {
            outfitsGrid.innerHTML = '<p class="empty-msg" style="grid-column: 1/-1; text-align: center; padding: 4rem; color: #999;">No saved outfit sets yet.</p>';
        } else {
            outfitsGrid.innerHTML = '<p class="empty-msg" style="grid-column: 1/-1; text-align: center; padding: 4rem; color: #999;">No archives match your search.</p>';
        }
        return;
    }

    filteredOutfits.forEach((outfit, index) => {
        const card = document.createElement('div');
        card.className = 'outfit-set-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="outfit-set-header">
                <h3>${outfit.name || 'Untitled Set'}</h3>
                <div class="header-actions">
                    <button class="action-btn small" onclick="renameOutfit(${outfit.id})" title="Rename"><i class="fa-solid fa-pen"></i></button>
                    <button class="action-btn small" onclick="deleteOutfit(${outfit.id})" title="Delete"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </div>
            <div class="outfit-set-images">
                ${outfit.items.map(item => `<img src="${item.image}" alt="${item.name}">`).join('')}
            </div>
            <p style="font-size: 0.8rem; color: #999; margin-top: 1rem;">${outfit.items.length} pieces curated</p>
        `;
        outfitsGrid.appendChild(card);
    });
}

function renameOutfit(id) {
    const outfit = savedOutfits.find(o => o.id === id);
    const newName = prompt('Enter a new name for this set:', outfit.name || '');
    if (newName !== null) {
        outfit.name = newName.trim() || 'Untitled Set';
        saveToLocal();
        renderSavedOutfits();
    }
}

function deleteOutfit(id) {
    savedOutfits = savedOutfits.filter(o => o.id !== id);
    saveToLocal();
    renderSavedOutfits();
}

function removeItem(id) {
    items = items.filter(i => i.id !== id);
    currentOutfit = currentOutfit.filter(i => i.id !== id);
    saveToLocal();
    renderWardrobe();
    renderOutfit();
}

function addToOutfit(id) {
    const item = items.find(i => i.id === id);
    if (!currentOutfit.some(i => i.id === id)) {
        currentOutfit.push(item);
        renderOutfit();
        if (!plannerPanel.classList.contains('open')) {
            plannerPanel.classList.add('open');
        }

        // Visual feedback
        const btn = event.currentTarget;
        const icon = btn.querySelector('i');
        icon.className = 'fa-solid fa-check';
        btn.classList.add('success');
        setTimeout(() => {
            icon.className = 'fa-solid fa-plus';
            btn.classList.remove('success');
        }, 1000);
    }
}

function renderOutfit() {
    outfitCanvas.innerHTML = '';
    outfitCount.innerText = currentOutfit.length;

    if (currentOutfit.length === 0) {
        outfitCanvas.innerHTML = `
            <div class="canvas-empty">
                <p>Curate your look by selecting items from your vault.</p>
            </div>
        `;
        return;
    }

    currentOutfit.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'canvas-item';
        // Elegant staggered offsets instead of random rotation
        const offset = (index % 2 === 0) ? -15 : 15;
        div.style.marginLeft = `${offset}px`;

        div.innerHTML = `
            <div class="canvas-item-inner">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h5>${item.name}</h5>
                    <span>${item.category}</span>
                </div>
                <button class="remove-item-btn" onclick="removeFromOutfit(${item.id})">&times;</button>
            </div>
        `;
        outfitCanvas.appendChild(div);
    });
}

function removeFromOutfit(id) {
    currentOutfit = currentOutfit.filter(i => i.id !== id);
    renderOutfit();
}

// Event Listeners
imageSourceType.addEventListener('change', (e) => {
    if (e.target.value === 'url') {
        urlInputGroup.classList.remove('hidden');
        fileInputGroup.classList.add('hidden');
        itemImageUrl.required = true;
        itemImageFile.required = false;
    } else {
        urlInputGroup.classList.add('hidden');
        fileInputGroup.classList.remove('hidden');
        itemImageUrl.required = false;
        itemImageFile.required = true;
    }
});

itemForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    let imageUrl = '';
    if (imageSourceType.value === 'url') {
        imageUrl = itemImageUrl.value;
    } else {
        const file = itemImageFile.files[0];
        if (file) {
            imageUrl = URL.createObjectURL(file);
        }
    }

    const newItem = {
        id: Date.now(),
        name: document.getElementById('item-name').value,
        category: document.getElementById('item-category').value,
        image: imageUrl
    };

    items.push(newItem);
    saveToLocal();
    renderWardrobe();
    addModal.classList.remove('open');
    itemForm.reset();

    urlInputGroup.classList.remove('hidden');
    fileInputGroup.classList.add('hidden');
});

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentView = btn.dataset.view;
        activeFilter = btn.dataset.filter || 'all';

        if (currentView === 'wardrobe') {
            wardrobeView.classList.remove('hidden');
            outfitsView.classList.add('hidden');
            renderWardrobe(activeFilter, searchInput.value);
        } else {
            wardrobeView.classList.add('hidden');
            outfitsView.classList.remove('hidden');
            renderSavedOutfits(searchInput.value);
        }
    });
});

searchInput.addEventListener('input', (e) => {
    if (currentView === 'wardrobe') {
        renderWardrobe(activeFilter, e.target.value);
    } else {
        renderSavedOutfits(e.target.value);
    }
});

if (openModalBtn) openModalBtn.addEventListener('click', () => addModal.classList.add('open'));
closeModalBtns.forEach(btn => btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    if (modal) modal.classList.remove('open');
}));

togglePlannerBtn.addEventListener('click', () => plannerPanel.classList.toggle('open'));
closePlannerBtn.addEventListener('click', () => plannerPanel.classList.remove('open'));

function shuffleOutfit() {
    currentOutfit = [];
    const categories = ['tops', 'bottoms', 'shoes', 'outerwear', 'accessories'];

    categories.forEach(cat => {
        const catItems = items.filter(i => i.category === cat);
        if (catItems.length > 0) {
            const randomItem = catItems[Math.floor(Math.random() * catItems.length)];
            currentOutfit.push(randomItem);
        }
    });

    renderOutfit();
    if (!plannerPanel.classList.contains('open')) {
        plannerPanel.classList.add('open');
    }
}

document.getElementById('shuffle-outfit').addEventListener('click', shuffleOutfit);

document.getElementById('clear-outfit').addEventListener('click', () => {
    currentOutfit = [];
    renderOutfit();
});

document.getElementById('save-outfit').addEventListener('click', () => {
    if (currentOutfit.length > 0) {
        const nameInput = document.getElementById('outfit-name-input');
        const outfitName = nameInput.value.trim() || 'Party Chic';

        const newOutfit = {
            id: Date.now(),
            name: outfitName,
            items: [...currentOutfit]
        };
        savedOutfits.push(newOutfit);
        saveToLocal();
        alert(`"${outfitName}" successfully archived in My Outfits!`);
        currentOutfit = [];
        nameInput.value = '';
        renderOutfit();
        plannerPanel.classList.remove('open');
    }
});

// Vogue AI Logic
const aiModal = document.getElementById('ai-modal');
const openAiBtn = document.getElementById('open-ai-modal');
const runAiBtn = document.getElementById('run-ai-curation');
const aiPrompt = document.getElementById('ai-prompt');
const aiLoading = document.getElementById('ai-loading');
const aiResult = document.getElementById('ai-result');
const aiCurationText = document.getElementById('ai-curation-text');
const aiPreviewGrid = document.getElementById('ai-preview-grid');
const aiApplyBtn = document.getElementById('ai-apply-outfit');

let lastAiOutfit = [];
let typeWriterTimeout;

function stopTypeWriter() {
    clearTimeout(typeWriterTimeout);
}

if (openAiBtn) {
    openAiBtn.addEventListener('click', () => {
        aiModal.classList.add('open');
        aiResult.classList.add('hidden');
        aiLoading.classList.add('hidden');
        aiPrompt.value = '';
    });
}

async function startAiCuration() {
    const prompt = aiPrompt.value.toLowerCase();
    if (!prompt) return;

    aiLoading.classList.remove('hidden');
    aiResult.classList.add('hidden');

    // Simulate "Deep Analysis"
    await new Promise(r => setTimeout(r, 2000));

    const recommendation = generateAIOutfit(prompt);
    lastAiOutfit = recommendation.outfit;

    aiLoading.classList.add('hidden');
    aiResult.classList.remove('hidden');

    // Typewriter effect for AI notes
    aiCurationText.innerText = '';
    stopTypeWriter();
    typeWriter(recommendation.note, aiCurationText);

    // Render previews
    aiPreviewGrid.innerHTML = '';
    recommendation.outfit.forEach(item => {
        const img = document.createElement('img');
        img.src = item.image;
        img.title = item.name;
        aiPreviewGrid.appendChild(img);
    });
}

function generateAIOutfit(prompt) {
    const categories = ['tops', 'bottoms', 'outerwear', 'shoes', 'accessories'];
    const outfit = [];

    // Simple Keyword Mapping
    const keywords = {
        vintage: ['vintage', 'retro', 'leather', 'classic'],
        chic: ['chic', 'elegant', 'luxury', 'modern'],
        casual: ['casual', 'minimal', 'basics', 'comfy'],
        street: ['street', 'graphic', 'modern', 'grunge'],
        bright: ['bright', 'floral', 'sweet', 'white'],
        dark: ['dark', 'black', 'grunge', 'leather']
    };

    // Find the dominant theme
    let theme = 'chic'; // default
    for (const [key, val] of Object.entries(keywords)) {
        if (prompt.includes(key)) {
            theme = key;
            break;
        }
    }

    const themeKeywords = keywords[theme];

    categories.forEach(cat => {
        const catItems = items.filter(i => i.category === cat);
        // Try to find an item matching the theme tags
        let match = catItems.find(i => i.tags && i.tags.some(tag => themeKeywords.includes(tag)));

        // Fallback to random if no theme match
        if (!match && catItems.length > 0) {
            match = catItems[Math.floor(Math.random() * catItems.length)];
        }

        if (match) outfit.push(match);
    });

    const notes = {
        vintage: "I've curated a timeless silhouette for you. The textures and classic cuts evoke a 1950s cinematic aesthetic with a modern 'Vogue' edge.",
        chic: "Sophistication is key. I've selected pieces with clean lines and premium details to ensure an effortlessly elegant presence.",
        casual: "Understated and elevated. This look prioritizes comfort without sacrificing style, ideal for a curated off-duty appearance.",
        street: "Bold, modern, and high-impact. This curation blends contemporary street textures with an editorial 'Vogue' finish.",
        bright: "A fresh, luminance-focused curation. These pieces work together to create a light, optimistic, and high-fashion spring look.",
        dark: "Mood and mystery define this set. I've layered deep tones and sharp textures for a powerful, avant-garde silhouette."
    };

    return { outfit, note: notes[theme] };
}

function typeWriter(text, element, i = 0) {
    if (i < text.length) {
        element.innerHTML += text.charAt(i);
        typeWriterTimeout = setTimeout(() => typeWriter(text, element, i + 1), 20);
    }
}

if (runAiBtn) runAiBtn.addEventListener('click', startAiCuration);

if (aiApplyBtn) {
    aiApplyBtn.addEventListener('click', () => {
        currentOutfit = [...lastAiOutfit];
        renderOutfit();
        aiModal.classList.remove('open');
        if (!plannerPanel.classList.contains('open')) {
            plannerPanel.classList.add('open');
        }
    });
}

// Global Re-render on LocalStorage Update (to handle merged items)
window.addEventListener('storage', () => {
    items = JSON.parse(localStorage.getItem('wardrobe')) || localAssets;
    savedOutfits = JSON.parse(localStorage.getItem('outfits')) || [];
    renderWardrobe();
});

// Initial Render
renderWardrobe();
renderOutfit();
renderSavedOutfits(); // Ensure archives load on start
