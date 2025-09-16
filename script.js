document.addEventListener('DOMContentLoaded', () => {
    // Cart functionality
    let cart = [];
    
    const cartBtn = document.getElementById('cart-btn');
    const cartDrawer = document.querySelector('.cart-drawer');
    const closeCart = document.getElementById('close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.getElementById('close-checkout');
    const summaryItems = document.getElementById('summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTotal = document.getElementById('summary-total');
    
    // Open cart
    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('open');
    });
    
    // Close cart
    closeCart.addEventListener('click', () => {
        cartDrawer.classList.remove('open');
    });
    
    // Add to cart
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price'));
            const image = button.getAttribute('data-image');
            
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, image, quantity: 1 });
            }
            
            updateCart();
        });
    });
    
    // Update cart
    function updateCart() {
        cartItems.innerHTML = '';
        let subtotal = 0;
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        } else {
            cart.forEach(item => {
                subtotal += item.price * item.quantity;
                
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });
            
            // Update remove buttons
            document.querySelectorAll('.cart-item-remove').forEach(button => {
                button.addEventListener('click', () => {
                    const id = button.getAttribute('data-id');
                    cart = cart.filter(item => item.id !== id);
                    updateCart();
                });
            });
        }
        
        const shipping = 5.00;
        const total = subtotal + shipping;
        
        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        cartTotal.textContent = `$${total.toFixed(2)}`;
        summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
        summaryTotal.textContent = `$${total.toFixed(2)}`;
        
        document.querySelector('.cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Update review items
        const reviewItems = document.getElementById('review-items');
        reviewItems.innerHTML = '';
        cart.forEach(item => {
            const reviewItem = document.createElement('div');
            reviewItem.classList.add('review-item');
            reviewItem.innerHTML = `
                <div>${item.name} x ${item.quantity}</div>
                <div>$${item.price.toFixed(2)}</div>
            `;
            reviewItems.appendChild(reviewItem);
        });
        
        summaryItems.innerHTML = reviewItems.innerHTML;
    }
    
    // Checkout modal
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty. Add items before proceeding to checkout.');
            return;
        }
        checkoutModal.classList.add('active');
        cartDrawer.classList.remove('open');
    });
    
    closeCheckout.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });
    
    // Checkout steps
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    
    document.getElementById('step1-next').addEventListener('click', () => {
        if (validateStep1()) {
            step1.classList.remove('active');
            step2.classList.add('active');
            updateReviewShipping();
        }
    });
    
    document.getElementById('step2-back').addEventListener('click', () => {
        step2.classList.remove('active');
        step1.classList.add('active');
    });
    
    document.getElementById('step2-next').addEventListener('click', () => {
        if (validateStep2()) {
            step2.classList.remove('active');
            step3.classList.add('active');
            updateReviewPayment();
        }
    });
    
    document.getElementById('step3-back').addEventListener('click', () => {
        step3.classList.remove('active');
        step2.classList.add('active');
    });
    
    document.getElementById('place-order').addEventListener('click', () => {
        alert('Order placed successfully!');
        cart = [];
        updateCart();
        checkoutModal.classList.remove('active');
    });
    
    // Validation for Step 1
    function validateStep1() {
        const inputs = step1.querySelectorAll('input[required], select[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                valid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        if (!valid) {
            alert('Please fill in all required fields.');
        }
        return valid;
    }
    
    // Validation for Step 2
    function validateStep2() {
        const inputs = step2.querySelectorAll('input[required], select[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                valid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        if (!valid) {
            alert('Please fill in all required fields.');
        }
        return valid;
    }
    
    // Update review shipping info
    function updateReviewShipping() {
        const firstName = step1.querySelector('input[required]:nth-child(1)').value;
        const lastName = step1.querySelector('input[required]:nth-child(2)').value;
        const address = step1.querySelector('input[required]:nth-child(3)').value;
        const city = step1.querySelector('input[required]:nth-child(4)').value;
        const state = step1.querySelector('input[required]:nth-child(5)').value;
        const postal = step1.querySelector('input[required]:nth-child(6)').value;
        const country = step1.querySelector('select[required]').value;
        
        document.getElementById('review-name').textContent = `${firstName} ${lastName}`;
        document.getElementById('review-address').textContent = address;
        document.getElementById('review-city-state').textContent = `${city}, ${state} ${postal}`;
        document.getElementById('review-country').textContent = country;
    }
    
    // Update review payment info
    function updateReviewPayment() {
        const cardNumber = step2.querySelector('input[required]:nth-child(1)').value;
        const month = step2.querySelector('select[required]:nth-child(1)').value;
        const year = step2.querySelector('select[required]:nth-child(2)').value;
        
        document.getElementById('review-card').textContent = `Card ending in ${cardNumber.slice(-4)}`;
        document.getElementById('review-expiry').textContent = `Expires ${month}/${year}`;
    }
});