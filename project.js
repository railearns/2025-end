
const cart = [];

const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const cartClose = document.getElementById("cartClose");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSummary = document.getElementById("cartSummary");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Add-to-cart buttons
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".art-card");
        const id = card.dataset.id;
        const title = card.dataset.title;
        const price = Number(card.dataset.price);

        // check if already in cart
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id, title, price, qty: 1 });
        }

        updateCartUI();
    });
});

// Open/close cart
cartBtn.addEventListener("click", () => {
    cartModal.classList.remove("hidden");
});

cartClose.addEventListener("click", () => {
    cartModal.classList.add("hidden");
});

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        cartModal.classList.add("hidden");
    }
});

// Remove item from cart
function removeFromCart(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
        cart.splice(index, 1);
        updateCartUI();
    }
}

// Update cart UI + summary text
function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    // Update list
    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.qty;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div>
                <span class="cart-item-title">${item.title}</span>
                <span> × ${item.qty}</span>
            </div>
            <div>
                $${item.price * item.qty}
                <button class="cart-item-remove" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    // Attach remove handlers
    document.querySelectorAll(".cart-item-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            removeFromCart(id);
        });
    });

    cartTotal.textContent = totalPrice.toString();

    // Update cart summary for the contact form
    if (cart.length === 0) {
        cartSummary.value = "No artworks selected yet.";
    } else {
        const summaryLines = cart.map(item =>
            `${item.title} × ${item.qty} = $${item.price * item.qty}`
        );
        summaryLines.push(`Total: $${totalPrice}`);
        cartSummary.value = summaryLines.join("\n");
    }
}

// Initial cart summary text
updateCartUI();

// Fake form submission (front-end only)
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Here you would normally send data to your backend or email service.
    // For now, just show a success message.
    formStatus.textContent = "Thank you! Your inquiry has been recorded (demo only).";
    formStatus.style.color = "#9ae6b4";

    // Clear inputs but keep cart summary & cart itself
    contactForm.name.value = "";
    contactForm.email.value = "";
    contactForm.message.value = "";
});
