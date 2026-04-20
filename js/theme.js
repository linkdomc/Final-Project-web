const body = document.body;
const themeToggle = document.getElementById('themeToggle');

function updateThemeButton() {
    if (!themeToggle) return;
    themeToggle.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
}

function applyTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark');
    } else {
        body.classList.remove('dark');
    }
    updateThemeButton();
}

function setTheme(theme) {
    localStorage.setItem('siteTheme', theme);
    applyTheme(theme);
}

function getStoredTheme() {
    const saved = localStorage.getItem('siteTheme');
    if (saved === 'light' || saved === 'dark') {
        return saved;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initThemeSettings() {
    const themeSelectors = document.querySelectorAll('[name="siteTheme"]');
    themeSelectors.forEach(selector => {
        selector.addEventListener('change', (event) => {
            if (event.target.checked) {
                setTheme(event.target.value);
            }
        });
    });
    const themeModeRadios = document.querySelectorAll('[name="siteTheme"]');
    const activeTheme = getStoredTheme();
    themeModeRadios.forEach(radio => {
        radio.checked = radio.value === activeTheme;
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextTheme = body.classList.contains('dark') ? 'light' : 'dark';
        setTheme(nextTheme);
    });
}

applyTheme(getStoredTheme());

document.addEventListener('DOMContentLoaded', () => {
    initThemeSettings();
});

// Load products from manifest.json (only on Products page)
if (document.getElementById('products-container')) {
    fetch('media/manifest.json')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('products-container');

            // Categories to display
            const categories = ['shirts', 'pants', 'accessories'];
            const categoryTitles = {
                shirts: 'Anime T-Shirts',
                pants: 'Anime Pants & Joggers',
                accessories: 'Anime Accessories'
            };

            categories.forEach(category => {
                if (data.links[category]) {
                    // Create section
                    const section = document.createElement('div');
                    section.className = 'products-section';

                    // Section title
                    const title = document.createElement('h2');
                    title.textContent = categoryTitles[category];
                    section.appendChild(title);

                    // Products grid
                    const grid = document.createElement('div');
                    grid.className = 'products-grid';

                    data.links[category].forEach(product => {
                        const card = document.createElement('div');
                        card.className = 'product-card';

                        // Product image container
                        const imageContainer = document.createElement('div');
                        imageContainer.className = 'image-container';
                        
                        const img = document.createElement('img');
                        img.className = 'product-image';
                        img.src = (product.images && product.images.length > 0) ? product.images[0] : 'https://via.placeholder.com/300x200?text=Product+Image';
                        img.alt = product.title;
                        imageContainer.appendChild(img);
                        
                        // Add gallery controls if multiple images
                        if (product.images && product.images.length > 1) {
                            let currentImageIndex = 0;
                            
                            const prevBtn = document.createElement('button');
                            prevBtn.className = 'gallery-btn prev-btn';
                            prevBtn.textContent = '‹';
                            prevBtn.onclick = () => {
                                currentImageIndex = (currentImageIndex - 1 + product.images.length) % product.images.length;
                                img.src = product.images[currentImageIndex];
                            };
                            imageContainer.appendChild(prevBtn);
                            
                            const nextBtn = document.createElement('button');
                            nextBtn.className = 'gallery-btn next-btn';
                            nextBtn.textContent = '›';
                            nextBtn.onclick = () => {
                                currentImageIndex = (currentImageIndex + 1) % product.images.length;
                                img.src = product.images[currentImageIndex];
                            };
                            imageContainer.appendChild(nextBtn);
                        }
                        
                        card.appendChild(imageContainer);

                        // Product title
                        const productTitle = document.createElement('h3');
                        productTitle.className = 'product-title';
                        productTitle.textContent = product.title;
                        card.appendChild(productTitle);

                        // Product description (using title as description for now)
                        const desc = document.createElement('p');
                        desc.className = 'product-description';
                        desc.textContent = product.title; // You can expand this with actual descriptions
                        card.appendChild(desc);

                        // Buy Now button
                        const btn = document.createElement('a');
                        btn.className = 'buy-now-btn';
                        btn.href = product.url;
                        btn.target = '_blank';
                        btn.textContent = 'Buy Now';
                        card.appendChild(btn);

                        grid.appendChild(card);
                    });

                    section.appendChild(grid);
                    container.appendChild(section);
                }
            });
        })
        .catch(error => {
            console.error('Error loading products:', error);
            const container = document.getElementById('products-container');
            if (container) {
                container.innerHTML = '<p>Error loading products. Please try again later.</p>';
            }
        });
}

// Load retailers from manifest.json (only on Retailers page)
if (document.getElementById('retailers-container')) {
    fetch('media/manifest.json')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('retailers-container');
            
            // Display Online Retailers
            if (data.retail && data.retail.online) {
                const onlineSection = document.createElement('div');
                onlineSection.className = 'retailers-section';
                
                const onlineTitle = document.createElement('h2');
                onlineTitle.textContent = 'Online Retailers';
                onlineSection.appendChild(onlineTitle);
                
                const onlineGrid = document.createElement('div');
                onlineGrid.className = 'retailers-grid';
                
                data.retail.online.forEach(retailer => {
                    const card = document.createElement('div');
                    card.className = 'retailer-card';
                    
                    // Retailer logo
                    if (retailer.logo) {
                        const logo = document.createElement('img');
                        logo.className = 'retailer-logo';
                        logo.src = retailer.logo;
                        logo.alt = retailer.name;
                        card.appendChild(logo);
                    }
                    
                    // Retailer name
                    const name = document.createElement('h3');
                    name.className = 'retailer-name';
                    name.textContent = retailer.name;
                    card.appendChild(name);
                    
                    // Visit button
                    const btn = document.createElement('a');
                    btn.className = 'visit-btn';
                    btn.href = retailer.url;
                    btn.target = '_blank';
                    btn.textContent = 'Visit Store';
                    card.appendChild(btn);
                    
                    onlineGrid.appendChild(card);
                });
                
                onlineSection.appendChild(onlineGrid);
                container.appendChild(onlineSection);
            }
            
            // Display Physical Retailers
            if (data.retail && data.retail.physical) {
                const physicalSection = document.createElement('div');
                physicalSection.className = 'retailers-section';
                
                const physicalTitle = document.createElement('h2');
                physicalTitle.textContent = 'Physical Store Locations';
                physicalSection.appendChild(physicalTitle);
                
                const physicalGrid = document.createElement('div');
                physicalGrid.className = 'retailers-grid';
                
                data.retail.physical.forEach(retailer => {
                    const card = document.createElement('div');
                    card.className = 'retailer-card';
                    
                    // Retailer logo
                    if (retailer.logo) {
                        const logo = document.createElement('img');
                        logo.className = 'retailer-logo';
                        logo.src = retailer.logo;
                        logo.alt = retailer.name;
                        card.appendChild(logo);
                    }
                    
                    // Retailer name
                    const name = document.createElement('h3');
                    name.className = 'retailer-name';
                    name.textContent = retailer.name;
                    card.appendChild(name);
                    
                    // Embedded map (if embed code is provided)
                    if (retailer.embed) {
                        const mapWrapper = document.createElement('div');
                        mapWrapper.innerHTML = retailer.embed;
                        card.appendChild(mapWrapper);
                    }
                    
                    // Button container for directions and visit buttons
                    const buttonContainer = document.createElement('div');
                    buttonContainer.style.display = 'flex';
                    buttonContainer.style.gap = '10px';
                    buttonContainer.style.justifyContent = 'center';
                    
                    // Get Directions button
                    const directionsBtn = document.createElement('a');
                    directionsBtn.className = 'visit-btn';
                    directionsBtn.href = `https://www.google.com/maps/search/${encodeURIComponent(retailer.name)}`;
                    directionsBtn.target = '_blank';
                    directionsBtn.textContent = 'Get Directions';
                    directionsBtn.style.flex = '1';
                    buttonContainer.appendChild(directionsBtn);
                    
                    // Visit Online button
                    const btn = document.createElement('a');
                    btn.className = 'visit-btn';
                    btn.href = retailer.url;
                    btn.target = '_blank';
                    btn.textContent = 'Visit Online';
                    btn.style.flex = '1';
                    buttonContainer.appendChild(btn);
                    
                    card.appendChild(buttonContainer);
                    
                    physicalGrid.appendChild(card);
                });
                
                physicalSection.appendChild(physicalGrid);
                container.appendChild(physicalSection);
            }
        })
        .catch(error => {
            console.error('Error loading retailers:', error);
            const container = document.getElementById('retailers-container');
            if (container) {
                container.innerHTML = '<p>Error loading retailers. Please try again later.</p>';
            }
        });
}

// Load popular items and retailers on home page
if (document.getElementById('popularItemsScrollBar') || document.getElementById('popularRetailersGrid')) {
    fetch('media/manifest.json')
        .then(response => response.json())
        .then(data => {
            // Load popular items with auto-scrolling
            const scrollBarContainer = document.getElementById('popularItemsScrollBar');
            if (scrollBarContainer) {
                // Get all products from all categories
                const allProducts = [];
                if (data.links.shirts) allProducts.push(...data.links.shirts);
                if (data.links.pants) allProducts.push(...data.links.pants);
                if (data.links.accessories) allProducts.push(...data.links.accessories);
                
                // Get 5 random products
                const randomProducts = [];
                const productsCopy = [...allProducts];
                for (let i = 0; i < Math.min(5, productsCopy.length); i++) {
                    const randomIndex = Math.floor(Math.random() * productsCopy.length);
                    randomProducts.push(productsCopy[randomIndex]);
                    productsCopy.splice(randomIndex, 1);
                }
                
                // Create carousel container
                const carousel = document.createElement('div');
                carousel.className = 'popular-carousel';
                
                const track = document.createElement('div');
                track.className = 'carousel-track';
                
                randomProducts.forEach((product, index) => {
                    const slide = document.createElement('div');
                    slide.className = 'carousel-slide';
                    slide.style.animationDelay = `${index * 2}s`;
                    
                    const card = document.createElement('div');
                    card.className = 'carousel-card';
                    
                    const img = document.createElement('img');
                    img.src = (product.images && product.images.length > 0) ? product.images[0] : 'https://via.placeholder.com/200x200?text=Product';
                    img.alt = product.title;
                    card.appendChild(img);
                    
                    const title = document.createElement('h3');
                    title.textContent = product.title;
                    card.appendChild(title);
                    
                    const btn = document.createElement('a');
                    btn.className = 'carousel-btn';
                    btn.href = product.url;
                    btn.target = '_blank';
                    btn.textContent = 'View';
                    card.appendChild(btn);
                    
                    slide.appendChild(card);
                    track.appendChild(slide);
                });

                // Duplicate slide set for seamless continuous animation
                track.innerHTML += track.innerHTML;
                
                carousel.appendChild(track);
                scrollBarContainer.replaceWith(carousel);
            }
            
            // Load retailers list (static, 5 random)
            const retailersContainer = document.getElementById('popularRetailersGrid');
            if (retailersContainer) {
                // Get all retailers (both online and physical)
                const allRetailers = [];
                if (data.retail.online) allRetailers.push(...data.retail.online);
                if (data.retail.physical) allRetailers.push(...data.retail.physical);
                
                // Get 5 random retailers
                const randomRetailers = [];
                const retailersCopy = [...allRetailers];
                for (let i = 0; i < Math.min(5, retailersCopy.length); i++) {
                    const randomIndex = Math.floor(Math.random() * retailersCopy.length);
                    randomRetailers.push(retailersCopy[randomIndex]);
                    retailersCopy.splice(randomIndex, 1);
                }
                
                // Create retailers list
                const list = document.createElement('div');
                list.className = 'retailers-list';
                
                randomRetailers.forEach(retailer => {
                    const item = document.createElement('div');
                    item.className = 'retailers-list-item';
                    
                    const logoContainer = document.createElement('div');
                    logoContainer.className = 'list-item-logo';
                    if (retailer.logo) {
                        const logo = document.createElement('img');
                        logo.src = retailer.logo;
                        logo.alt = retailer.name;
                        logoContainer.appendChild(logo);
                    }
                    item.appendChild(logoContainer);
                    
                    const info = document.createElement('div');
                    info.className = 'list-item-info';
                    
                    const name = document.createElement('h3');
                    name.textContent = retailer.name;
                    info.appendChild(name);
                    
                    const btn = document.createElement('a');
                    btn.className = 'list-item-btn';
                    btn.href = retailer.url;
                    btn.target = '_blank';
                    btn.textContent = 'Visit';
                    info.appendChild(btn);
                    
                    item.appendChild(info);
                    list.appendChild(item);
                });
                
                retailersContainer.replaceWith(list);
            }
        })
        .catch(error => {
            console.error('Error loading home page content:', error);
        });
}
