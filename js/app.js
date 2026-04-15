const productsData = [
  { id: 1, category: "Clothes", name: "Hummingbird Printed T-Shirt", price: 19.12, origPrice: 23.90, discount: 20, isNew: true, image: "img/product1.png", brand: "Studio Design" },
  { id: 2, category: "Clothes", name: "Hummingbird Printed Sweater", price: 28.72, origPrice: 35.90, discount: 20, isNew: true, image: "img/product2.png", brand: "Studio Design" },
  { id: 3, category: "Art", name: "The Best Is Yet To Come Framed Poster", price: 29.00, origPrice: null, discount: null, isNew: true, image: "img/product3.png", brand: "Graphic Corner" },
  { id: 4, category: "Art", name: "The Adventure Begins Framed Poster", price: 29.00, origPrice: null, discount: null, isNew: true, image: "img/product4.png", brand: "Graphic Corner" },
  { id: 5, category: "Art", name: "Today Is A Good Day Framed Poster", price: 29.00, origPrice: null, discount: null, isNew: true, image: "img/product5.png", brand: "Graphic Corner" },
  { id: 6, category: "Accessories", name: "Mug The Best Is Yet To Come", price: 11.90, origPrice: null, discount: null, isNew: true, image: "img/product6.png", brand: "Mug Maker" },
  { id: 7, category: "Accessories", name: "Mug The Adventure Begins", price: 11.90, origPrice: null, discount: null, isNew: true, image: "img/product7.png", brand: "Mug Maker" },
  { id: 8, category: "Accessories", name: "Mug Today Is A Good Day", price: 11.90, origPrice: null, discount: null, isNew: true, image: "img/product8.png", brand: "Mug Maker" },
  { id: 9, category: "Clothes", name: "Classic Mountain T-Shirt", price: 22.00, origPrice: 25.00, discount: 12, isNew: false, image: "img/product1.png", brand: "Adventure Wear" },
  { id: 10, category: "Accessories", name: "Premium Leather Wallet", price: 45.00, origPrice: null, discount: null, isNew: true, image: "img/product6.png", brand: "Leather Craft" },
  { id: 11, category: "Art", name: "Nature Harmony Poster", price: 15.00, origPrice: 20.00, discount: 25, isNew: false, image: "img/product3.png", brand: "Nature Art" },
  { id: 12, category: "Clothes", name: "Summer Breeze Polo", price: 34.00, origPrice: null, discount: null, isNew: true, image: "img/product2.png", brand: "Island Life" }
];

let cartItems = [];
let showingAllProducts = false;
let currentCategory = 'all';

const renderProducts = (products, limit = null) => {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    if (products.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5 text-muted">No products found.</div>';
        return;
    }

    const displayOnes = limit ? products.slice(0, limit) : products;

    displayOnes.forEach(p => {
        let badges = '';
        if (p.discount && p.isNew) {
            badges = `
                <div class="product-badge-container">
                    <span class="badge rounded-0 px-3 py-1 mb-0" style="background-color: #f39d72; color: white; font-size: 0.75rem; font-weight: 500;">-${p.discount}%</span>
                    <span class="badge rounded-0 px-3 py-1 mb-0" style="background-color: #24b9d7; color: white; font-size: 0.75rem; font-weight: 500;">New</span>
                </div>`;
        } else if (p.isNew) {
            badges = `
                <div class="product-badge-container">
                    <span class="badge rounded-0 px-3 py-1 mb-0" style="background-color: #24b9d7; color: white; font-size: 0.75rem; font-weight: 500;">New</span>
                </div>`;
        } else if (p.discount) {
             badges = `
                <div class="product-badge-container">
                    <span class="badge rounded-0 px-3 py-1 mb-0" style="background-color: #f39d72; color: white; font-size: 0.75rem; font-weight: 500;">-${p.discount}%</span>
                </div>`;
        }

        const price = p.discount 
            ? `<span class="text-muted text-decoration-line-through me-1" style="font-size: 0.8rem;">$${p.origPrice.toFixed(2)}</span><span class="fw-bold text-dark" style="font-size: 0.95rem;">$${p.price.toFixed(2)}</span>`
            : `<span class="fw-bold text-dark" style="font-size: 0.95rem;">$${p.price.toFixed(2)}</span>`;

        grid.innerHTML += `
            <div class="col">
                <div class="card h-100 product-card border-0 position-relative shadow-none">
                    ${badges}
                    <div class="product-img-wrapper">
                        <img src="${p.image}" class="card-img-top mix-blend-multiply" alt="${p.name}">
                        <div class="quick-view-overlay" onclick="openQuickView(${p.id})">
                           <i class="bi bi-search me-1"></i> Quick view
                        </div>
                    </div>
                    <div class="card-body p-2 text-center d-flex flex-column">
                        <p class="text-muted mb-0" style="font-size: 0.7rem; line-height: 1.2;">${p.brand}</p>
                        <h5 class="card-title fw-normal mb-1" style="font-size: 0.85rem; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.name}</h5>
                        <div class="mb-1">
                            <div class="d-flex justify-content-center align-items-center">${price}</div>
                        </div>
                        <div class="mt-1 button-container">
                            <button class="btn btn-sm btn-outline-dark w-100 rounded-0 add-to-cart-btn-v2" style="font-size: 0.65rem; padding: 4px;" onclick="addToCart(${p.id})">ADD TO CART</button>
                        </div>
                    </div>
                </div>
            </div>`;
    });
};

const addToCart = (id) => {
    const product = productsData.find(p => p.id === id);
    if (product) {
        cartItems.push(product);
        updateCartUI();
        
        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
          }
        });

        Toast.fire({
          icon: 'success',
          title: 'Added to cart',
          text: product.name
        });

        const targets = [document.getElementById('cartCount'), document.getElementById('cartCountMobile')];
        targets.forEach(t => {
            if (t) {
                const parent = t.parentElement.parentElement;
                parent.style.transform = 'scale(1.1)';
                setTimeout(() => parent.style.transform = 'scale(1)', 200);
            }
        });
    }
};

const removeFromCart = (i) => {
    cartItems.splice(i, 1);
    updateCartUI();
};

const checkoutCart = () => {
    if (cartItems.length === 0) {
        return Swal.fire({
            icon: 'warning',
            title: 'Empty Cart',
            text: 'Please add items to your cart before checking out.',
            confirmButtonColor: '#24b9d7'
        });
    }

    const total = cartItems.reduce((s, i) => s + i.price, 0).toFixed(2);

    Swal.fire({
        title: 'Complete your purchase?',
        text: `Total order amount: $${total}`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#24b9d7',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, checkout!',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Success!',
                text: 'Thank you for your purchase! Your order has been placed.',
                icon: 'success',
                confirmButtonColor: '#24b9d7'
            });
            cartItems = [];
            updateCartUI();
            const cvs = document.getElementById('cartOffcanvas');
            if (cvs) {
                const inst = bootstrap.Offcanvas.getInstance(cvs);
                if (inst) inst.hide();
            }
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            Swal.fire({
                title: 'Cancelled',
                text: 'Your purchase has been cancelled.',
                icon: 'error',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
};

const updateCartUI = () => {
    const counts = [document.getElementById('cartCount'), document.getElementById('cartCountMobile')];
    counts.forEach(c => { if (c) c.innerText = cartItems.length; });

    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotal');
    if (!container || !totalEl) return;

    if (cartItems.length === 0) {
        container.innerHTML = '<div class="text-center text-muted mt-5">Your cart is empty.</div>';
        totalEl.innerText = '$0.00';
        return;
    }

    let total = 0;
    container.innerHTML = cartItems.map((item, i) => {
        total += item.price;
        return `
            <div class="d-flex align-items-center justify-content-between border-bottom py-3">
                <div class="d-flex flex-column" style="flex: 1; margin-right: 15px; overflow: hidden;">
                    <span class="fw-bold small text-truncate">${item.name}</span>
                    <span class="text-primary fw-bold">$${item.price.toFixed(2)}</span>
                </div>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${i})"><i class="bi bi-trash"></i></button>
            </div>`;
    }).join('');
    totalEl.innerText = `$${total.toFixed(2)}`;
};

const openContactModal = () => {
    Swal.fire({
        title: 'Contact Us',
        html: `
            <div class="text-start">
                <div class="mb-3">
                    <label class="form-label small fw-bold">Name</label>
                    <input type="text" id="contactName" class="form-control" placeholder="Your name">
                </div>
                <div class="mb-3">
                    <label class="form-label small fw-bold">Email</label>
                    <input type="email" id="contactEmail" class="form-control" placeholder="Your email">
                </div>
                <div class="mb-3">
                    <label class="form-label small fw-bold">Message</label>
                    <textarea id="contactMessage" class="form-control" rows="3" placeholder="Tell us something..."></textarea>
                </div>
            </div>`,
        showCancelButton: true,
        confirmButtonText: 'Send Message',
        confirmButtonColor: '#24b9d7',
        preConfirm: () => {
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;
            if (!name || !email || !message) {
                Swal.showValidationMessage('Please fill in all fields');
            }
            return { name, email, message };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                icon: 'success',
                title: 'Sent!',
                text: 'Your message has been sent successfully.',
                confirmButtonColor: '#24b9d7'
            });
        }
    });
};

const openQuickView = (id) => {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const priceHtml = product.discount 
        ? `<span class="text-muted text-decoration-line-through me-2">$${product.origPrice.toFixed(2)}</span><span class="fw-bold text-primary fs-4">$${product.price.toFixed(2)}</span>`
        : `<span class="fw-bold text-primary fs-4">$${product.price.toFixed(2)}</span>`;

    const badgesHtml = product.discount 
        ? `<span class="badge bg-danger mb-2">-${product.discount}% OFF</span>` 
        : (product.isNew ? `<span class="badge bg-primary mb-2">NEW</span>` : '');

    Swal.fire({
        width: '800px',
        showCloseButton: true,
        showConfirmButton: false,
        padding: '0',
        html: `
            <div class="container-fluid p-0">
                <div class="row g-0 text-start">
                    <div class="col-md-6 bg-light d-flex align-items-center justify-content-center p-4">
                        <img src="${product.image}" class="img-fluid mix-blend-multiply" alt="${product.name}" style="max-height: 400px; width: auto; object-fit: contain;">
                    </div>
                    <div class="col-md-6 p-4 p-md-5 d-flex flex-column justify-content-center">
                        <nav aria-label="breadcrumb">
                          <ol class="breadcrumb mb-2" style="font-size: 0.75rem;">
                            <li class="breadcrumb-item"><a href="#" class="text-decoration-none text-muted">${product.category}</a></li>
                            <li class="breadcrumb-item active" aria-current="page">${product.brand}</li>
                          </ol>
                        </nav>
                        ${badgesHtml}
                        <h2 class="fw-bold mb-3" style="font-size: 1.5rem; color: #333;">${product.name}</h2>
                        <div class="mb-4">
                            ${priceHtml}
                        </div>
                        <div class="mb-4">
                            <p class="text-muted" style="font-size: 0.9rem; line-height: 1.6;">
                                High-quality electronic device from ${product.brand}. This product is designed to provide exceptional performance and 
                                style for your everyday tech needs. Features premium build quality and 1-year official warranty.
                            </p>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-primary py-3 fw-bold text-uppercase" onclick="Swal.close(); addToCart(${product.id})" style="background-color: #24b9d7; border: none; letter-spacing: 1px;">
                                <i class="bi bi-cart-plus me-2"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline-secondary py-2" onclick="Swal.close()">
                                Continue Shopping
                            </button>
                        </div>
                        <div class="mt-4 pt-3 border-top d-flex gap-3 align-items-center">
                            <span class="small fw-bold text-muted text-uppercase">Share:</span>
                            <div class="d-flex gap-2">
                                <a href="#" class="btn btn-sm btn-outline-light border text-dark rounded-circle"><i class="bi bi-facebook"></i></a>
                                <a href="#" class="btn btn-sm btn-outline-light border text-dark rounded-circle"><i class="bi bi-twitter"></i></a>
                                <a href="#" class="btn btn-sm btn-outline-light border text-dark rounded-circle"><i class="bi bi-instagram"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`,
        customClass: {
            container: 'quick-view-swal-container',
            popup: 'quick-view-swal-popup'
        }
    });
};

const openLoginModal = () => {
    Swal.fire({
        title: 'Sign In',
        html: `
            <div class="text-start">
                <div class="mb-3">
                    <label class="form-label small fw-bold">Email address</label>
                    <input type="email" id="loginEmail" class="form-control" placeholder="name@example.com">
                </div>
                <div class="mb-3">
                    <label class="form-label small fw-bold">Password</label>
                    <input type="password" id="loginPass" class="form-control" placeholder="Enter password">
                </div>
                <div class="form-check mb-3">
                    <input class="form-check-input" type="checkbox" id="rememberMe">
                    <label class="form-check-label small" for="rememberMe">Remember me</label>
                </div>
            </div>`,
        showCancelButton: true,
        confirmButtonText: 'Sign In',
        confirmButtonColor: '#24b9d7',
        preConfirm: () => {
            const email = document.getElementById('loginEmail').value;
            const pass = document.getElementById('loginPass').value;
            if (!email || !pass) {
                Swal.showValidationMessage('Email and password required');
            }
            return { email, pass };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                icon: 'success',
                title: 'Welcome Back!',
                text: `Logged in as ${result.value.email}`,
                confirmButtonColor: '#24b9d7'
            });
        }
    });
};

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsData, 8);
    updateCartUI();

    const allProdLink = document.getElementById('allProductsLink');
    if (allProdLink) {
        allProdLink.addEventListener('click', (e) => {
            e.preventDefault();
            const filtered = currentCategory === 'all' ? productsData : productsData.filter(p => p.category.toLowerCase() === currentCategory.toLowerCase());
            
            if(!showingAllProducts) {
                renderProducts(filtered);
                allProdLink.innerText = 'Show less <';
                showingAllProducts = true;
            } else {
                const limit = (currentCategory === 'all' || filtered.length > 8) ? 8 : null;
                renderProducts(filtered, limit);
                allProdLink.innerText = currentCategory === 'all' ? 'All products >' : `All ${currentCategory} >`;
                showingAllProducts = false;
            }
        });
    }

    const contactLink = document.getElementById('contactLink');
    if (contactLink) {
        contactLink.addEventListener('click', (e) => {
            e.preventDefault();
            openContactModal();
        });
    }

    const loginLink = document.getElementById('loginLink');
    if (loginLink) {
        // Now handled by direct link to login.html
    }

    const forms = ['searchForm', 'searchFormMobile', 'searchFormMobileMain'];
    const inputs = ['searchInput', 'searchInputMobile', 'searchInputMobileMain'];

    forms.forEach((f, idx) => {
        const formEl = document.getElementById(f);
        const inputEl = document.getElementById(inputs[idx]);
        if (formEl && inputEl) {
            formEl.addEventListener('submit', (e) => {
                e.preventDefault();
                const v = inputEl.value.toLowerCase().trim();
                const res = productsData.filter(p => p.name.toLowerCase().includes(v) || p.category.toLowerCase().includes(v) || p.brand.toLowerCase().includes(v));
                renderProducts(res);
                
                // Reset category filters and state
                currentCategory = 'search';
                document.querySelectorAll('.category-filter').forEach(l => l.classList.remove('active', 'text-primary'));
                const st = document.querySelector('.section-title');
                if (st) st.innerText = `SEARCH RESULTS FOR "${v.toUpperCase()}"`;
                if (allProdLink) allProdLink.innerText = 'All products >';
            });
            inputEl.addEventListener('input', (e) => { 
                if (!e.target.value) {
                    currentCategory = 'all';
                    document.querySelectorAll('.category-filter').forEach(l => l.classList.remove('active', 'text-primary'));
                    document.querySelectorAll('.category-filter[data-category="all"]').forEach(l => l.classList.add('active', 'text-primary'));
                    const st = document.querySelector('.section-title');
                    if (st) st.innerText = 'POPULAR PRODUCTS';
                    renderProducts(productsData, showingAllProducts ? null : 8); 
                }
            });
        }
    });

    document.querySelectorAll('.category-filter').forEach(link => {
        link.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-category');
            if (cat) {
                currentCategory = cat;
                showingAllProducts = false;

                // Update UI
                document.querySelectorAll('.category-filter').forEach(l => l.classList.remove('active', 'text-primary'));
                document.querySelectorAll(`.category-filter[data-category="${cat}"]`).forEach(l => l.classList.add('active', 'text-primary'));
                
                const st = document.querySelector('.section-title');
                if (st) st.innerText = cat === 'all' ? 'POPULAR PRODUCTS' : cat.toUpperCase();
                
                if (allProdLink) {
                    allProdLink.innerText = cat === 'all' ? 'All products >' : `All ${cat} >`;
                }

                const filtered = cat === 'all' ? productsData : productsData.filter(p => p.category.toLowerCase() === cat.toLowerCase());
                const limit = (cat === 'all' && !showingAllProducts) ? 8 : (filtered.length > 8 ? 8 : null);
                renderProducts(filtered, limit);
            }
        });
    });
});
