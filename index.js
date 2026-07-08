// 📌 STEP 1: Wait for the page to load completely
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ Page loaded! Everything is ready.");
    
    // 📌 STEP 2: Now safely get the HTML elements
    const barcodeInput = document.getElementById('barcodeInput');
    const searchBtn = document.getElementById('searchBtn');
    const productDisplay = document.getElementById('productDisplay');
    
    // 📌 STEP 3: Check if we found everything
    if (!barcodeInput) {
        console.error("❌ Oh no! Couldn't find barcodeInput!");
        return;
    }
    if (!searchBtn) {
        console.error("❌ Oh no! Couldn't find searchBtn!");
        return;
    }
    if (!productDisplay) {
        console.error("❌ Oh no! Couldn't find productDisplay!");
        return;
    }
    
    console.log("✅ Found all HTML elements!");
    
    // 📌 STEP 4: Add event listeners
    searchBtn.addEventListener('click', function() {
        console.log("🖱️ Search button was clicked!");
        searchProduct();
    });
    
    barcodeInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            console.log("⌨️ Enter key was pressed!");
            searchProduct();
        }
    });
    
    // 📌 STEP 5: The search function
    async function searchProduct() {
        console.log("🔍 Starting to search...");
        
        try {
            const barcode = barcodeInput.value.trim();
            console.log("📝 Looking for barcode:", barcode || "(empty)");
            
            if (!barcode) {
                productDisplay.innerHTML = '<p class="error-message">⚠️ Please enter a barcode number!</p>';
                return;
            }
            
            productDisplay.innerHTML = '<div class="loading">🔍 Searching for product...</div>';
            
            const url = `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`;
            console.log("🌐 Fetching:", url);
            
            const response = await fetch(url);
            console.log("📡 Response status:", response.status);
            
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log("📦 Data received!");
            
            if (data.status === 0) {
                productDisplay.innerHTML = `<p class="error-message">❌ Product with barcode ${barcode} not found!</p>`;
                return;
            }
            
            const product = data.product;
            displayProduct(product);
            
        } catch (error) {
            console.error("💥 ERROR:", error);
            productDisplay.innerHTML = `
                <div class="error-message">
                    <p>❌ Oops! Something went wrong:</p>
                    <p style="font-size: 14px; margin-top: 10px; color: #666;">${error.message}</p>
                    <p style="font-size: 12px; margin-top: 5px; color: #999;">Check the console (F12) for details</p>
                </div>
            `;
        }
    }
    
    // 📌 STEP 6: Display the product
    function displayProduct(product) {
        console.log("🎨 Displaying product...");
        
        try {
            const productName = product.product_name || 'Unknown Product';
            const imageUrl = product.image_url || 'https://via.placeholder.com/200?text=No+Image';
            const ingredients = product.ingredients_text || 'No ingredients listed.';
            const brands = product.brands || 'Unknown brand';
            const countries = product.countries || 'Unknown origin';
            const nutrition = product.nutriments || {};
            
            let html = `
                <div class="product-card">
                    <h2 class="product-name">${productName}</h2>
                    <img src="${imageUrl}" alt="${productName}">
                    <p><strong>Brand:</strong> ${brands}</p>
                    <p><strong>Country:</strong> ${countries}</p>
                    <div class="section-title">📋 Ingredients</div>
                    <div class="ingredients">${ingredients}</div>
            `;
            
            if (Object.keys(nutrition).length > 0) {
                html += `
                    <div class="section-title">📊 Nutrition Facts (per 100g)</div>
                    <div class="nutrition-grid">
                        ${nutrition.energy ? `<div class="nutrition-item"><span>🔥 Energy</span><span>${nutrition.energy} kcal</span></div>` : ''}
                        ${nutrition.fat ? `<div class="nutrition-item"><span>🥑 Fat</span><span>${nutrition.fat}g</span></div>` : ''}
                        ${nutrition.saturated_fat ? `<div class="nutrition-item"><span>🧈 Saturated Fat</span><span>${nutrition.saturated_fat}g</span></div>` : ''}
                        ${nutrition.carbohydrates ? `<div class="nutrition-item"><span>🍞 Carbs</span><span>${nutrition.carbohydrates}g</span></div>` : ''}
                        ${nutrition.sugars ? `<div class="nutrition-item"><span>🍬 Sugars</span><span>${nutrition.sugars}g</span></div>` : ''}
                        ${nutrition.proteins ? `<div class="nutrition-item"><span>🥩 Protein</span><span>${nutrition.proteins}g</span></div>` : ''}
                        ${nutrition.salt ? `<div class="nutrition-item"><span>🧂 Salt</span><span>${nutrition.salt}g</span></div>` : ''}
                    </div>
                `;
            }
            
            html += `</div>`;
            productDisplay.innerHTML = html;
            console.log("✅ Product displayed!");
            
        } catch (error) {
            console.error("💥 Error displaying product:", error);
            productDisplay.innerHTML = `<div class="error-message">❌ Error: ${error.message}</div>`;
        }
    }
    
    // 📌 STEP 7: Load a default product when the page opens
    console.log("🚀 Loading default product...");
    searchProduct();
    
    console.log("✅ App is ready!");
}); // 👈 This is the end of DOMContentLoaded