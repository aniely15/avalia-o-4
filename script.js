
/* =========================================
   VOLT PC - FUNCIONALIDADES
   ========================================= */

// ELEMENTOS
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartModal = document.getElementById("cartModal");

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkout");
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

// CARRINHO
let cart = [];

// FORMATAÇÃO DE PREÇO
function formatPrice(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// AVISO NA TELA
let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// ADICIONAR PRODUTO AO CARRINHO
const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        showToast(name + " adicionado ao carrinho!");

    });

});

// ATUALIZAR CARRINHO
function updateCart() {

    // Atualiza quantidade total
    const totalQuantity = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    cartCount.textContent = totalQuantity;

    // Se estiver vazio
    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Seu carrinho está vazio.
            </p>
        `;

        cartTotal.textContent = formatPrice(0);
        return;
    }

    // Exibe produtos
    cartItemsContainer.innerHTML = "";

    cart.forEach((item, index) => {

        const itemElement = document.createElement("div");

        itemElement.classList.add("cart-item");

        itemElement.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)}</p>
            </div>

            <span class="cart-item-quantity">
                Qtd: ${item.quantity}
            </span>

            <button
                class="remove-item"
                data-index="${index}"
                aria-label="Remover produto">
                ✕
            </button>
        `;

        cartItemsContainer.appendChild(itemElement);

    });

    // Calcula valor total
    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    cartTotal.textContent = formatPrice(total);

    // Botões para remover produtos
    const removeButtons = document.querySelectorAll(".remove-item");

    removeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart.splice(index, 1);

            updateCart();

            showToast("Produto removido do carrinho.");

        });

    });

}

// ABRIR CARRINHO
openCart.addEventListener("click", () => {

    cartModal.classList.add("active");

});

// FECHAR CARRINHO NO BOTÃO X
closeCart.addEventListener("click", () => {

    cartModal.classList.remove("active");

});

// FECHAR CARRINHO CLICANDO FORA
cartModal.addEventListener("click", (event) => {

    if (event.target === cartModal) {
        cartModal.classList.remove("active");
    }

});

// FECHAR CARRINHO COM ESC
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        cartModal.classList.remove("active");
    }

});

// BOTÃO DE FINALIZAR (DEMONSTRAÇÃO)
checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Adicione algum produto antes!");

        return;
    }

    showToast("Pedido demonstrativo realizado com sucesso!");

    cart = [];

    updateCart();

    cartModal.classList.remove("active");

});

// MENU HAMBÚRGUER
menuToggle.addEventListener("click", () => {

    nav.classList.toggle("active");

});

// FECHAR MENU AO CLICAR EM UM LINK
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});

// FORMULÁRIO DE CONTATO
contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value;

    showToast("Obrigado, " + name + "! Mensagem enviada.");

    contactForm.reset();

});