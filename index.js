document.addEventListener('DOMContentLoaded', () => {
    // 1. Мобильное меню
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // 2. Фильтрация категорий
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Логика Корзины
    let cart = [];
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeModal = document.getElementById('close-modal');
    const cartCount = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Открыть/закрыть корзину
    cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
    closeModal.addEventListener('click', () => cartModal.classList.remove('active'));

    // Добавление в корзину
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.count++;
            } else {
                cart.push({ id, name, price, count: 1 });
            }

            updateCart();
        });
    });

    // Обновление отображения корзины
    function updateCart() {
        // Считаем общее количество
        const totalCount = cart.reduce((sum, item) => sum + item.count, 0);
        cartCount.textContent = totalCount;

        // Рендерим элементы
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Корзина пока пуста</p>';
            cartTotalPrice.textContent = '0';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let totalSum = 0;

        cart.forEach(item => {
            totalSum += item.price * item.count;

            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <div style="font-size: 12px; color: #94a3b8;">${item.price} ₽ х ${item.count}</div>
                </div>
                <div><strong>${item.price * item.count} ₽</strong></div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalPrice.textContent = totalSum;
    }

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Добавьте хотя бы один товар в корзину!');
            return;
        }
        alert('Спасибо за заказ! Наш менеджер уже готов его принять.');
        cart = [];
        updateCart();
        cartModal.classList.remove('active');
    });
});