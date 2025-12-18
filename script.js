let cart = {};

window.addEventListener("DOMContentLoaded", () => {
    const cartButton = document.getElementById("cartButton");
    const cartSection = document.getElementById("cartSection");
    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");

    // Обработка кнопок "Купить билет"
    document.querySelectorAll(".ticket-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;

            // Добавляем в корзину, если нет
            if (!cart[name]) cart[name] = 1;

            // Создаём блок выбора количества
            const counter = document.createElement("div");
            counter.className = "ticket-counter";
            counter.innerHTML = `
                <button class="minus">−</button>
                <span class="count">${cart[name]}</span>
                <button class="plus">+</button>
            `;

            // Скрываем кнопку
            btn.style.display = "none";

            // Вставляем новый блок
            btn.parentElement.appendChild(counter);

            // Логика кнопок
            counter.querySelector(".plus").addEventListener("click", () => changeCount(name, 1, btn, counter));
            counter.querySelector(".minus").addEventListener("click", () => changeCount(name, -1, btn, counter));

            updateCart();
        });
    });

    function changeCount(name, diff, btn, counter) {
        cart[name] += diff;

        if (cart[name] <= 0) {
            delete cart[name];
            counter.remove();          // удаляем блок выбора количества
            btn.style.display = "";    // возвращаем "купить билет"
            updateCart();
            return;
        }

        counter.querySelector(".count").textContent = cart[name];
        updateCart();
    }

    function updateCart() {
        const count = Object.values(cart).reduce((a, b) => a + b, 0);
        cartCount.textContent = count;

        cartSection.style.display = count > 0 ? "block" : "none";
        cartItems.innerHTML = "";

        Object.keys(cart).forEach(item => {
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `${item} — ${cart[item]} шт.`;
            cartItems.appendChild(div);
        });
    }

    cartButton.addEventListener("click", () => {
        cartSection.scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("clearCart").addEventListener("click", () => {
        cart = {};
        // Удаляем блоки количества
        document.querySelectorAll(".ticket-counter").forEach(el => {
            const parent = el.parentElement;
            const btn = parent.querySelector(".ticket-btn");
            if (btn) btn.style.display = "";
            el.remove();
        });
        updateCart();
    });

    document.getElementById("checkout").addEventListener("click", () => {
    window.location.href = "payment.html";
});
});

