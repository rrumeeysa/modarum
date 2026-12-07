const products = {
    "haki-blazer": {
        name: "Haki Kadife Blazer",
        category: "Ceket",
        price: 2499.90,
        imageOne: "images/haki_kadife1.avif",
        imageTwo: "images/haki_kadife2.avif"
    },
    "siyah-ceket": {
        name: "Kruvaze Siyah Ceket",
        category: "Ceket",
        price: 2199.90,
        imageOne: "images/kruvaze_ceket.avif",
        imageTwo: "images/kruvaze_ceket2.avif"
    },
    "krem-gomlek": {
        name: "Oversize Krem Gömlek",
        category: "Gömlek",
        price: 999.90,
        imageOne: "images/oversizekremgömlek1.jpg",
        imageTwo: "images/oversizekremgömlek2.jpg"
    },
    "palazzo-pantolon": {
        name: "Palazzo Kumaş Pantolon",
        category: "Pantolon",
        price: 1299.90,
        imageOne: "images/palazzopantolon1.jpg",
        imageTwo: "images/palazzopantolon2.jpg"
    },
    "saten-elbise": {
        name: "Saten Midi Elbise",
        category: "Elbise",
        price: 1699.90,
        imageOne: "images/satenmidielbise1.webp",
        imageTwo: "images/satenmidielbise2.webp"
    },
    "triko-kazak": {
        name: "Triko Polo Kazak",
        category: "Kazak",
        price: 1099.90,
        imageOne: "images/kazak1.webp",
        imageTwo: "images/kazak2.webp"
    },
    "deri-canta": {
        name: "Deri Omuz Çantası",
        category: "Aksesuar",
        price: 1499.90,
        imageOne: "images/dericanta1.webp",
        imageTwo: "images/dericanta2.webp"
    },
    "suet-bot": {
        name: "Süet Bilekte Bot",
        category: "Ayakkabı",
        price: 1899.90,
        imageOne: "images/bilekte_bot1.avif",
        imageTwo: "images/bilekte_bot2.avif"
    }
};

let cart = JSON.parse(localStorage.getItem("modarumCart")) || [];

function saveCart() {
    localStorage.setItem("modarumCart", JSON.stringify(cart));
}

function addCartItem(name, price, size, color, quantity) {
    const existingItem = cart.find(item =>
        item.name === name &&
        item.size === size &&
        item.color === color
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name,
            price,
            size,
            color,
            quantity
        });
    }

    saveCart();
}

function updateCartTotal() {
    const count = document.querySelector("#cartCount");

    if (count) {
        count.textContent = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }
}

function setupMenu() {
    const button = document.querySelector("#menuButton");
    const links = document.querySelector("#navLinks");

    if (button && links) {
        button.onclick = () => links.classList.toggle("open");
    }
}

function setupSlider() {
    const slider = document.querySelector(".hero-slider");

    if (!slider) {
        return;
    }

    const slides = slider.querySelectorAll(".slide");
    let current = 0;

    function showSlide(index) {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });
    }

    setInterval(() => showSlide(current + 1), 5000);

    document.querySelector("#nextSlide")?.addEventListener(
        "click",
        () => showSlide(current + 1)
    );

    document.querySelector("#prevSlide")?.addEventListener(
        "click",
        () => showSlide(current - 1)
    );
}
function renderCart() {
    const cartItems = document.querySelector("#cartItems");
    const cartTotal = document.querySelector("#cartTotal");
    const summaryTotal = document.querySelector("#summaryTotal");

    if (!cartItems) {
        return;
    }

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Sepetiniz boş.</p>";
    } else {
        cartItems.innerHTML = cart.map((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            return `
                <article class="cart-item">
                    <div>
                        <h3>${item.name}</h3>
                        <p>Beden: ${item.size || "-"}</p>
                        <p>Renk: ${item.color || "-"}</p>
                        <p>Birim fiyat: ${item.price.toFixed(2)} TL</p>
                    </div>

                    <div class="quantity-control">
                        <button
                            class="quantity-button decrease"
                            data-index="${index}"
                            type="button">
                            −
                        </button>

                        <strong>${item.quantity}</strong>

                        <button
                            class="quantity-button increase"
                            data-index="${index}"
                            type="button">
                            +
                        </button>
                    </div>

                    <strong>${itemTotal.toFixed(2)} TL</strong>
                </article>
            `;
        }).join("");
    }

    const totalText = total.toFixed(2) + " TL";

    if (cartTotal) {
        cartTotal.textContent = totalText;
    }

    if (summaryTotal) {
        summaryTotal.textContent = totalText;
    }

    document.querySelectorAll(".increase").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);

            cart[index].quantity++;
            saveCart();
            updateCartTotal();
            renderCart();
        });
    });

    document.querySelectorAll(".decrease").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            } else {
                cart.splice(index, 1);
            }

            saveCart();
            updateCartTotal();
            renderCart();
        });
    });
}

function setupCartButtons() {
    const clearButton = document.querySelector("#clearCart");
    const confirmButton = document.querySelector("#confirmCart");

    if (clearButton) {
        clearButton.addEventListener("click", () => {
            if (cart.length === 0) {
                return;
            }

            if (confirm("Sepeti tamamen temizlemek istiyor musunuz?")) {
                cart.length = 0;
                saveCart();
                updateCartTotal();
                renderCart();
            }
        });
    }

    if (confirmButton) {
        confirmButton.addEventListener("click", () => {
            if (cart.length === 0) {
                alert("Sepetiniz boş.");
                return;
            }

            window.location.href = "odeme.html";
        });
    }
}

function setupFilters() {
    const searchInput = document.querySelector("#searchInput");
    const categoryFilter = document.querySelector("#categoryFilter");
    const cards = document.querySelectorAll(".collection-card");
    const emptyMessage = document.querySelector("#emptyProducts");

    if (!searchInput || !categoryFilter) {
        return;
    }

    function filterProducts() {
        const searchText =
            searchInput.value.toLocaleLowerCase("tr-TR");

        const selectedCategory = categoryFilter.value;
        let visibleCount = 0;

        cards.forEach(card => {
            const productName =
                card.dataset.name.toLocaleLowerCase("tr-TR");

            const productCategory = card.dataset.category;

            const matchesSearch =
                productName.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            const shouldShow =
                matchesSearch && matchesCategory;

            card.style.display = shouldShow ? "block" : "none";

            if (shouldShow) {
                visibleCount++;
            }
        });

        if (emptyMessage) {
            emptyMessage.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    }

    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);

    const categoryFromUrl =
        new URLSearchParams(window.location.search).get("kategori");

    if (categoryFromUrl) {
        categoryFilter.value = categoryFromUrl;
    }

    filterProducts();
}

function setupFavorites() {
    let favorites =
        JSON.parse(localStorage.getItem("modarumFavorites")) || [];

    const productCards = document.querySelectorAll(".collection-card");

    productCards.forEach(card => {
        if (card.querySelector(".favorite-button")) {
            return;
        }

        const productUrl = new URL(
            card.getAttribute("href"),
            window.location.href
        );

        const slug = productUrl.searchParams.get("urun");

        const favoriteButton = document.createElement("button");

        favoriteButton.type = "button";
        favoriteButton.className = "favorite-button";
        favoriteButton.textContent =
            favorites.includes(slug) ? "♥" : "♡";
        favoriteButton.setAttribute(
            "aria-label",
            "Favorilere ekle veya çıkar"
        );

        favoriteButton.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();

            if (favorites.includes(slug)) {
                favorites = favorites.filter(item => item !== slug);
                favoriteButton.textContent = "♡";
            } else {
                favorites.push(slug);
                favoriteButton.textContent = "♥";
            }

            localStorage.setItem(
                "modarumFavorites",
                JSON.stringify(favorites)
            );
        });

        card.appendChild(favoriteButton);
    });

    const favoriteGrid = document.querySelector("#favoriteGrid");
    const emptyFavorites = document.querySelector("#emptyFavorites");

    if (!favoriteGrid) {
        return;
    }

    favoriteGrid.innerHTML = "";

    favorites.forEach(slug => {
        const product = products[slug];

        if (!product) {
            return;
        }

        const card = document.createElement("a");

        card.className = "collection-card";
        card.href = `urun-detay.html?urun=${slug}`;

        card.innerHTML = `
            <img src="${product.imageOne}" alt="${product.name}">

            <button
                class="favorite-button favorite-remove"
                type="button">
                ♥
            </button>

            <div>
                <small>${product.category}</small>
                <h2>${product.name}</h2>
                <p>${product.price.toFixed(2)} TL</p>
            </div>
        `;

        card.querySelector(".favorite-remove").addEventListener(
            "click",
            event => {
                event.preventDefault();
                event.stopPropagation();

                favorites = favorites.filter(item => item !== slug);

                localStorage.setItem(
                    "modarumFavorites",
                    JSON.stringify(favorites)
                );

                card.remove();

                if (!favoriteGrid.children.length) {
                    emptyFavorites.style.display = "block";
                }
            }
        );

        favoriteGrid.appendChild(card);
    });

    if (emptyFavorites) {
        emptyFavorites.style.display =
            favorites.length ? "none" : "block";
    }
}


function setupProductDetail() {
    const detailImage = document.querySelector("#detailImageOne");

    if (!detailImage) {
        return;
    }

    const slug = new URLSearchParams(
        window.location.search
    ).get("urun");

    const product = products[slug];

    if (!product) {
        document.querySelector("#detailName").textContent =
            "Ürün bulunamadı.";
        return;
    }

    document.querySelector("#detailImageOne").src =
        product.imageOne;

    document.querySelector("#detailImageTwo").src =
        product.imageTwo;

    document.querySelector("#detailImageOne").alt =
        product.name;

    document.querySelector("#detailImageTwo").alt =
        product.name;

    document.querySelector("#detailName").textContent =
        product.name;

    document.querySelector("#detailCategory").textContent =
        product.category;

    document.querySelector("#detailPrice").textContent =
        product.price.toFixed(2) + " TL";

    const size = document.querySelector("#size");
    const color = document.querySelector("#color");
    const quantity = document.querySelector("#detailQuantity");
    const message = document.querySelector("#detailMessage");
    const addButton = document.querySelector("#addDetailCart");
    const orderButton = document.querySelector("#createOrder");

    function getOptions() {
        const selectedSize = size.value;
        const selectedColor = color.value;
        const selectedQuantity = Number(quantity.value);

        if (!selectedSize) {
            message.textContent = "Lütfen beden seçiniz.";
            message.style.color = "crimson";
            return null;
        }

        if (!selectedColor) {
            message.textContent = "Lütfen renk seçiniz.";
            message.style.color = "crimson";
            return null;
        }

        if (selectedQuantity < 1) {
            message.textContent =
                "Lütfen geçerli bir adet seçiniz.";
            message.style.color = "crimson";
            return null;
        }

        return {
            size: selectedSize,
            color: selectedColor,
            quantity: selectedQuantity
        };
    }

    if (addButton) {
        addButton.addEventListener("click", () => {
            const options = getOptions();

            if (!options) {
                return;
            }

            addCartItem(
                product.name,
                product.price,
                options.size,
                options.color,
                options.quantity
            );

            updateCartTotal();

            message.textContent =
                "Ürün sepete eklendi. Alışverişe devam edebilirsiniz.";
            message.style.color = "green";
        });
    }

    if (orderButton) {
        orderButton.addEventListener("click", () => {
            const options = getOptions();

            if (!options) {
                return;
            }

            addCartItem(
                product.name,
                product.price,
                options.size,
                options.color,
                options.quantity
            );

            window.location.href = "sepet.html";
        });
    }
}
function setupPaymentForm() {
    const form = document.querySelector("#paymentForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const message = document.querySelector("#paymentMessage");

        if (cart.length === 0) {
            message.textContent = "Sepetiniz boş.";
            message.style.color = "crimson";
            return;
        }

        const card = document.querySelector("#cardNumber")
            .value.replace(/\s/g, "");
        const date = document.querySelector("#cardDate").value.trim();
        const cvv = document.querySelector("#cardCvv").value.trim();

        if (!/^\d{16}$/.test(card)) {
            message.textContent = "Kart numarası 16 haneli olmalıdır.";
            message.style.color = "crimson";
            return;
        }

        if (!/^\d{2}\/\d{2}$/.test(date)) {
            message.textContent = "Tarih AA/YY biçiminde olmalıdır.";
            message.style.color = "crimson";
            return;
        }

        if (!/^\d{3}$/.test(cvv)) {
            message.textContent = "CVV 3 haneli olmalıdır.";
            message.style.color = "crimson";
            return;
        }

        message.textContent = "Siparişiniz başarıyla oluşturuldu.";
        message.style.color = "green";

        cart.length = 0;
        saveCart();
        renderCart();
        form.reset();

        setTimeout(() => {
            window.location.href = "index.html";
        }, 2000);
    });
}

function setupContactForm() {
    const form = document.querySelector("#contactForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const email = document.querySelector("#contactEmail").value.trim();
        const result = document.querySelector("#contactResult");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            result.textContent = "Geçerli bir e-posta giriniz.";
            result.style.color = "crimson";
            return;
        }

        result.textContent = "Mesajınız başarıyla gönderildi.";
        result.style.color = "green";
        form.reset();
    });
}

function setupTheme() {
    const button = document.querySelector("#themeButton");

    if (localStorage.getItem("modarumTheme") === "dark") {
        document.body.classList.add("dark-mode");
    }

    if (!button) return;

    button.textContent =
        document.body.classList.contains("dark-mode") ? "☀" : "☾";

    button.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const dark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "modarumTheme",
            dark ? "dark" : "light"
        );

        button.textContent = dark ? "☀" : "☾";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupSlider();
    setupMenu();
    setupFilters();
    setupProductDetail();
    renderCart();
    updateCartTotal();
    setupCartButtons();
    setupPaymentForm();
    setupContactForm();
    setupTheme();
    setupFavorites();
});
