// Add your products here.
// Use your own product images and Amazon affiliate links.

const products = [
    // Example structure:
    //
    // {
    //     name: "Product Name",
    //     price: "€99.99",
    //     image: "images/product.jpg",
    //     link: "YOUR_AMAZON_AFFILIATE_LINK"
    // }
];

const productGrid = document.getElementById("productGrid");

function displayProducts() {
    productGrid.innerHTML = "";

    if (products.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state">
                <h3>New discoveries are on their way.</h3>
                <p>Our collection is currently being curated.</p>
            </div>
        `;
        return;
    }

    products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";

        const imageArea = document.createElement("div");
        imageArea.className = "product-image";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        image.onerror = () => {
            imageArea.innerHTML = '<span class="image-fallback">IMAGE UNAVAILABLE</span>';
        };

        imageArea.appendChild(image);

        const info = document.createElement("div");
        info.className = "product-info";

        const name = document.createElement("h3");
        name.className = "product-name";
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price;

        const button = document.createElement("a");
        button.className = "product-button";
        button.href = product.link;
        button.target = "_blank";
        button.rel = "sponsored noopener noreferrer";
        button.textContent = "VIEW PRODUCT";

        info.append(name, price, button);
        card.append(imageArea, info);
        productGrid.appendChild(card);
    });
}

displayProducts();