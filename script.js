// Recipe data
const recipes = [
    {
        id: "espresso",
        name: "Classic Espresso",
        emoji: "☕",
        difficulty: "Medium",
        image: "https://images.unsplash.com/photo-1646990378613-36e90fcf40cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGNvZmZlZSUyMGN1cHxlbnwxfHx8fDE3NTk0MTA2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "The perfect shot takes only 25-30 seconds to brew!",
        ingredients: [
            "18-20g finely ground coffee",
            "30ml hot water (90-95°C)",
        ],
        instructions: [
            "Grind coffee beans to a fine consistency",
            "Tamp the grounds evenly in the portafilter",
            "Brew for 25-30 seconds",
            "Enjoy your rich, concentrated shot!",
        ],
    },
    {
        id: "latte",
        name: "Creamy Latte",
        emoji: "🥛",
        difficulty: "Easy",
        image: "https://images.unsplash.com/photo-1667388363683-a07bbf0c84b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGFydCUyMGhlYXJ0fGVufDF8fHx8MTc1OTQyMjY5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "Latte art was invented in Italy in the 1980s!",
        ingredients: [
            "1 shot espresso",
            "250ml steamed milk",
            "Small amount of milk foam",
        ],
        instructions: [
            "Brew a shot of espresso",
            "Steam milk until creamy and warm",
            "Pour milk slowly into espresso",
            "Create latte art if feeling creative!",
        ],
    },
    {
        id: "cappuccino",
        name: "Frothy Cappuccino",
        emoji: "🫧",
        difficulty: "Medium",
        image: "https://images.unsplash.com/photo-1643909618082-d916d591c2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBwdWNjaW5vJTIwZm9hbXxlbnwxfHx8fDE3NTk0ODk1NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "Named after Capuchin monks because of its color!",
        ingredients: [
            "1 shot espresso",
            "100ml steamed milk",
            "100ml milk foam",
        ],
        instructions: [
            "Pull a perfect espresso shot",
            "Steam milk to create microfoam",
            "Pour equal parts espresso, steamed milk, and foam",
            "Dust with cocoa powder if desired",
        ],
    },
    {
        id: "iced-coffee",
        name: "Refreshing Iced Coffee",
        emoji: "🧊",
        difficulty: "Easy",
        image: "https://images.unsplash.com/photo-1641659736749-8bbae305e475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwY29mZmVlJTIwZ2xhc3N8ZW58MXx8fHwxNzU5NDk3NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "Iced coffee became popular in Algeria in the 1840s!",
        ingredients: [
            "200ml brewed coffee (cooled)",
            "Ice cubes",
            "Milk or cream (optional)",
            "Sugar or sweetener (optional)",
        ],
        instructions: [
            "Brew strong coffee and let it cool",
            "Fill a glass with ice cubes",
            "Pour coffee over ice",
            "Add milk and sweetener to taste",
        ],
    },
    {
        id: "mocha",
        name: "Chocolate Mocha",
        emoji: "🍫",
        difficulty: "Easy",
        image: "https://images.unsplash.com/photo-1604298545771-6aafca512943?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2NoYSUyMGNob2NvbGF0ZSUyMGNvZmZlZXxlbnwxfHx8fDE3NTk0OTc2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "Mocha is named after the Yemeni port city of Mokha!",
        ingredients: [
            "1 shot espresso",
            "2 tbsp chocolate syrup",
            "250ml steamed milk",
            "Whipped cream (optional)",
        ],
        instructions: [
            "Add chocolate syrup to your cup",
            "Pour espresso over chocolate",
            "Stir to combine",
            "Add steamed milk and top with whipped cream",
        ],
    },
    {
        id: "flat-white",
        name: "Silky Flat White",
        emoji: "☁️",
        difficulty: "Hard",
        image: "https://images.unsplash.com/photo-1727080409436-356bdc609899?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbGF0JTIwd2hpdGUlMjBjb2ZmZWV8ZW58MXx8fHwxNzU5NDk3NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "A flat white has a higher coffee-to-milk ratio than a latte!",
        ingredients: [
            "2 shots espresso",
            "150ml microfoam milk",
        ],
        instructions: [
            "Pull a double shot of espresso",
            "Steam milk to create silky microfoam",
            "Pour milk in a circular motion",
            "Aim for a thin layer of foam on top",
        ],
    },
    {
        id: "affogato",
        name: "Sweet Affogato",
        emoji: "🍨",
        difficulty: "Easy",
        image: "https://images.unsplash.com/photo-1562037408-d1b741ccd19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZmZvZ2F0byUyMGljZSUyMGNyZWFtfGVufDF8fHx8MTc1OTQ5NzYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "Affogato means 'drowned' in Italian!",
        ingredients: [
            "1 scoop vanilla gelato/ice cream",
            "1 shot hot espresso",
        ],
        instructions: [
            "Place a scoop of gelato in a glass",
            "Brew a fresh shot of espresso",
            "Pour hot espresso over the gelato",
            "Enjoy immediately as it melts!",
        ],
    },
    {
        id: "macchiato",
        name: "Bold Macchiato",
        emoji: "✨",
        difficulty: "Medium",
        image: "https://images.unsplash.com/photo-1674642387246-463a03b100be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNjaGlhdG8lMjBjb2ZmZWV8ZW58MXx8fHwxNzU5NDg5NTUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        funFact: "Macchiato means 'stained' or 'marked' in Italian!",
        ingredients: [
            "1 shot espresso",
            "1-2 tbsp foamed milk",
        ],
        instructions: [
            "Pull an espresso shot",
            "Steam a small amount of milk",
            "Add just a dollop of foam on top",
            "Enjoy the strong coffee flavor with a touch of milk!",
        ],
    },
];

// State
let unlockedRecipes = new Set();
let currentView = 'landing';

// DOM Elements
const landingPage = document.getElementById('landing-page');
const galleryPage = document.getElementById('gallery-page');
const startButton = document.getElementById('start-button');
const homeButton = document.getElementById('home-button');
const recipeGrid = document.getElementById('recipe-grid');
const progressLabel = document.getElementById('progress-label');
const progressPercent = document.getElementById('progress-percent');
const progressFill = document.getElementById('progress-fill');
const victoryAlert = document.getElementById('victory-alert');
const confettiContainer = document.getElementById('confetti-container');

// Initialize
function init() {
    renderRecipes();
    updateProgress();
    
    // Event Listeners
    startButton.addEventListener('click', showGallery);
    homeButton.addEventListener('click', showLanding);
}

// View Management
function showGallery() {
    landingPage.classList.remove('active');
    galleryPage.classList.add('active');
    currentView = 'gallery';
}

function showLanding() {
    galleryPage.classList.remove('active');
    landingPage.classList.add('active');
    currentView = 'landing';
}

// Render Recipes
function renderRecipes() {
    recipeGrid.innerHTML = '';
    
    recipes.forEach((recipe, index) => {
        const card = createRecipeCard(recipe, index);
        recipeGrid.appendChild(card);
    });
}

// Create Recipe Card
function createRecipeCard(recipe, index) {
    const wrapper = document.createElement('div');
    wrapper.className = 'recipe-card-wrapper';
    wrapper.style.animationDelay = `${index * 0.1}s`;
    wrapper.dataset.recipeId = recipe.id;
    
    const isUnlocked = unlockedRecipes.has(recipe.id);
    
    wrapper.innerHTML = `
        <div class="recipe-card-inner">
            <!-- Front -->
            <div class="recipe-card-front">
                <div class="card-image">
                    ${isUnlocked ? 
                        `<img src="${recipe.image}" alt="${recipe.name}" onerror="this.style.display='none'">` :
                        `<div class="locked-placeholder">
                            <svg class="lock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                        </div>`
                    }
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <h3 class="card-title">
                            <span class="card-emoji">${recipe.emoji}</span>
                            <span>${isUnlocked ? recipe.name : '???'}</span>
                        </h3>
                        ${isUnlocked ? `
                            <svg class="unlock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
                            </svg>
                        ` : ''}
                    </div>
                    ${isUnlocked ? `
                        <div class="difficulty-badge difficulty-${recipe.difficulty.toLowerCase()}">
                            ${recipe.difficulty}
                        </div>
                        <p class="fun-fact">${recipe.funFact}</p>
                        <p class="recipe-hint">
                            <svg class="star-icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            Click to see the recipe!
                        </p>
                    ` : `
                        <p class="locked-message">Click to unlock this mysterious coffee recipe!</p>
                    `}
                </div>
            </div>
            
            <!-- Back -->
            <div class="recipe-card-back">
                <div class="card-back-content">
                    <div class="back-header">
                        <span class="card-emoji">${recipe.emoji}</span>
                        <h3>${recipe.name}</h3>
                    </div>
                    
                    <div class="ingredients-section">
                        <h4>Ingredients:</h4>
                        <ul class="ingredients-list">
                            ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="instructions-section">
                        <h4>Instructions:</h4>
                        <ol class="instructions-list">
                            ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
                        </ol>
                    </div>
                    
                    <p class="flip-hint">Click again to flip back</p>
                </div>
            </div>
        </div>
    `;
    
    // Add click event
    wrapper.addEventListener('click', () => handleCardClick(recipe.id, wrapper));
    
    return wrapper;
}

// Handle Card Click
function handleCardClick(recipeId, cardElement) {
    const isUnlocked = unlockedRecipes.has(recipeId);
    
    if (!isUnlocked) {
        // Unlock the recipe
        unlockRecipe(recipeId);
    } else {
        // Flip the card
        cardElement.classList.toggle('flipped');
    }
}

// Unlock Recipe
function unlockRecipe(recipeId) {
    unlockedRecipes.add(recipeId);
    renderRecipes();
    updateProgress();
    showConfetti();
    
    // Check for victory
    if (unlockedRecipes.size === recipes.length) {
        showVictory();
    }
}

// Update Progress
function updateProgress() {
    const count = unlockedRecipes.size;
    const total = recipes.length;
    const percentage = Math.round((count / total) * 100);
    
    progressLabel.textContent = `Collection Progress: ${count} / ${total}`;
    progressPercent.textContent = `${percentage}% Complete`;
    progressFill.style.width = `${percentage}%`;
}

// Show Victory
function showVictory() {
    victoryAlert.classList.remove('hidden');
}

// Show Confetti
function showConfetti() {
    const emojis = ['☕', '✨', '⭐', '🌟', '💫'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        const xOffset = (Math.random() - 0.5) * 1000;
        const yOffset = Math.random() * 1000;
        
        confetti.style.setProperty('--x', `${xOffset}px`);
        confetti.style.setProperty('--y', `${yOffset}px`);
        
        confettiContainer.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}

// Start the app
init();
