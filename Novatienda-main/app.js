document.addEventListener("DOMContentLoaded", () => {
    // --- Elementos generales ---
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartBody = document.getElementById('cart-body');
    
    // --- Búsqueda ---
    const searchIcon = document.getElementById('search-icon');
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');

    // --- Login Modal ---
    const userIcon = document.getElementById('user-icon');
    const loginModal = document.getElementById('login-modal');
    const closeLogin = document.getElementById('close-login');
    const loginBtn = document.getElementById('login-btn');
    
    // --- Login Real (Formulario) ---
    const loginForm = document.getElementById('login-form');
    
    // --- LÓGICA CARRITO CON LOCALSTORAGE ---
    let cartItems = JSON.parse(localStorage.getItem('nova_cart')) || [];
    updateCartUI();

    if(cartIcon && cartSidebar) {
        cartIcon.addEventListener('click', () => cartSidebar.classList.add('active'));
    }

    if(closeCartBtn && cartSidebar) {
        closeCartBtn.addEventListener('click', () => cartSidebar.classList.remove('active'));
    }

    // --- LÓGICA APERTURA Y FILTRADO DE BÚSQUEDA ---
    if(searchIcon && searchContainer && searchInput) {
        const closeSearchBtn = document.getElementById('search-close-btn');

        const cerrarBuscador = () => {
            searchContainer.style.display = "none";
        };

        searchIcon.addEventListener('click', () => {
            if (searchContainer.style.display === "block") {
                cerrarBuscador();
            } else {
                searchContainer.style.display = "block";
                searchInput.focus();
                renderRecentSearches();
            }
        });

        if(closeSearchBtn) {
            closeSearchBtn.addEventListener('click', cerrarBuscador);
        }

        const recentListContainer = document.getElementById('recent-searches-list');
        const clearRecentBtn = document.getElementById('clear-recent-btn');

        document.querySelectorAll('.search-tag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                const query = e.target.getAttribute('data-query') || e.target.innerText.trim();
                searchInput.value = query;
                saveRecentSearch(query);
                handleSearchAction(query);
            });
        });

        function handleSearchAction(term) {
            const lowerTerm = term.toLowerCase().trim();
            if (!lowerTerm) return;

            saveRecentSearch(term);
            cerrarBuscador();

            if (lowerTerm.includes('buzo verde')) {
                window.location.href = `hombre-baggy.html?search=${encodeURIComponent(lowerTerm)}`;
            } else if (lowerTerm.includes('jordan') || lowerTerm.includes('baggy') || lowerTerm.includes('oversize') || lowerTerm.includes('hombre')) {
                window.location.href = `hombre.html?search=${encodeURIComponent(lowerTerm)}`;
            } else if (lowerTerm.includes('vestidos') || lowerTerm.includes('mujer')) {
                window.location.href = `mujer.html?search=${encodeURIComponent(lowerTerm)}`;
            } else if (lowerTerm.includes('ofertas')) {
                window.location.href = `ofertas.html?search=${encodeURIComponent(lowerTerm)}`;
            } else {
                window.location.href = `index.html?search=${encodeURIComponent(lowerTerm)}`;
            }
        }

        function saveRecentSearch(term) {
            let recent = JSON.parse(localStorage.getItem('nova_recent_searches')) || [];
            recent = recent.filter(item => item.toLowerCase() !== term.toLowerCase());
            recent.unshift(term);
            if (recent.length > 5) recent.pop();
            localStorage.setItem('nova_recent_searches', JSON.stringify(recent));
        }

        function renderRecentSearches() {
            if (!recentListContainer) return;
            let recent = JSON.parse(localStorage.getItem('nova_recent_searches')) || [];
            recentListContainer.innerHTML = '';
            
            if (recent.length === 0) {
                recentListContainer.innerHTML = '<p style="color: #999; font-size: 14px; padding: 5px 0;">No hay búsquedas recientes</p>';
                return;
            }

            recent.forEach(term => {
                const div = document.createElement('div');
                div.classList.add('recent-item');
                div.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 8px 0; cursor: pointer; font-size: 15px;";
                div.innerHTML = `<span>${term}</span> <i class="fa-solid fa-arrow-right" style="font-size: 12px; color: #757575;"></i>`;
                
                div.addEventListener('click', () => {
                    searchInput.value = term;
                    handleSearchAction(term);
                });
                
                recentListContainer.appendChild(div);
            });
        }

        if (clearRecentBtn) {
            clearRecentBtn.addEventListener('click', () => {
                localStorage.removeItem('nova_recent_searches');
                renderRecentSearches();
            });
        }

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const valorBusqueda = searchInput.value.trim();
                if (valorBusqueda !== "") {
                    handleSearchAction(valorBusqueda);
                }
            }
        });
    }

    // --- FILTRADO AUTOMÁTICO DE PRODUCTOS ---
    const params = new URLSearchParams(window.location.search);
    const searchQuery = params.get('search');

    if (searchQuery && typeof products !== 'undefined') {
        const grid = document.querySelector('.products-grid');
        if (grid) {
            const heroSection = document.querySelector('.hero') || document.querySelector('.offer-banner');
            if (heroSection) {
                heroSection.style.display = 'none';
            }

            document.querySelectorAll('.section-title').forEach(titulo => {
                titulo.style.display = 'none';
            });

            const filtered = products.filter(p => 
                p.nombre.toLowerCase().includes(searchQuery) || 
                (p.categoria && p.categoria.toLowerCase().includes(searchQuery))
            );

            if (filtered.length > 0) {
                grid.innerHTML = filtered.map(p => `
                    <div class="product-card">
                        <div class="product-img-holder"><img src="${p.imagen}" alt="${p.nombre}"></div>
                        <div class="product-info">
                            <h3 class="product-title">${p.nombre}</h3>
                            <p class="product-price">${p.precio}</p>
                            <button class="add-to-cart-btn">AGREGAR</button>
                        </div>
                    </div>
                `).join('');

                grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                grid.innerHTML = `<p style="padding: 40px; text-align: center; font-size: 16px;">No encontramos resultados para "${searchQuery}".</p>`;
                grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    // --- LÓGICA LOGIN MODAL ---
    if(userIcon && loginModal) {
        userIcon.addEventListener('click', () => loginModal.style.display = 'flex');
        if(closeLogin) closeLogin.addEventListener('click', () => loginModal.style.display = 'none');
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            window.location.href = "login.html"; 
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            alert("¡Has iniciado sesión correctamente!");
            window.location.href = "index.html"; 
        });
    }

    // --- LÓGICA AGREGAR PRODUCTOS (ROBUSTA) ---
    document.addEventListener('click', (e) => {
        const button = e.target.closest('button');
        if (!button) return;

        const isAddBtn = button.classList.contains('add-to-cart-btn') || 
                         button.innerText.toUpperCase().includes('AGREGAR');

        if (isAddBtn) {
            if (button.id === 'login-btn') return;

            const card = button.closest('.product-card');
            if (!card) return;

            const name = card.querySelector('.product-title, h3')?.innerText || 'Producto';
            const price = card.querySelector('.product-price, p')?.innerText || '$0';
            const imgElement = card.querySelector('img');
            const image = imgElement ? imgElement.src : '';

            cartItems.push({ id: Date.now(), name, price, image, quantity: 1 });
            localStorage.setItem('nova_cart', JSON.stringify(cartItems));
            
            updateCartUI();
            
            if(cartSidebar) cartSidebar.classList.add('active');
        }
    });

    // --- CARGAR PRODUCTOS EN LA TABLA DE CARRITO.HTML ---
    const cartTableBody = document.getElementById('cart-page-items');
    if (cartTableBody) {
        cartTableBody.innerHTML = '';
        let subtotal = 0;

        if (cartItems.length === 0) {
            cartTableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 20px; color: #64748b;">Tu carrito está vacío</td></tr>`;
            const subtotalElem = document.getElementById('summary-subtotal');
            const totalElem = document.getElementById('summary-total');
            if (subtotalElem) subtotalElem.innerText = '$0 COP';
            if (totalElem) totalElem.innerText = '$0 COP';
        } else {
            cartItems.forEach((item, index) => {
                let rawPrice = item.price || 0;
                if (typeof rawPrice === 'string') {
                    rawPrice = Number(rawPrice.replace(/[^0-9]/g, '')) || 0;
                }
                let quantity = Number(item.quantity || 1);
                let name = item.name || item.title || 'Producto';
                let image = item.image || '';

                const itemTotal = rawPrice * quantity;
                subtotal += itemTotal;

                cartTableBody.innerHTML += `
                    <tr style="border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #334155;">
                        <td style="padding: 15px 0; display: flex; align-items: center; gap: 12px;">
                            <img src="${image}" alt="" style="width: 50px; height: 50px; object-fit: cover; border-radius: 6px;">
                            <span>${name}</span>
                        </td>
                        <td style="padding: 15px 0;">$${rawPrice.toLocaleString()} COP</td>
                        <td style="padding: 15px 0;">${quantity}</td>
                        <td style="padding: 15px 0; font-weight: bold;">$${itemTotal.toLocaleString()} COP</td>
                        <td style="padding: 15px 0; text-align: right;">
                            <button onclick="removeFromCartPage(${index})" style="background: none; border: none; color: #ef4444; cursor: pointer;"><i class="fa-solid fa-trash"></i></button>
                        </td>
                    </tr>
                `;
            });

            const subtotalElem = document.getElementById('summary-subtotal');
            const totalElem = document.getElementById('summary-total');
            if (subtotalElem) subtotalElem.innerText = `$${subtotal.toLocaleString()} COP`;
            if (totalElem) totalElem.innerText = `$${subtotal.toLocaleString()} COP`;
        }
    }

    // --- LÓGICA CONTACTO ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert('¡Gracias por tu mensaje, ' + name + '! Nos pondremos en contacto pronto.');
            contactForm.reset();
        });
    }

    // --- LÓGICA CHATBOT ASISTENTE DE ESTILO ---
    const chatToggleBtn = document.getElementById('chat-toggle-btn');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatBtn = document.getElementById('close-chat-btn');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');

    let chatStep = 0;
    let userData = { nombre: '', edad: '', estatura: '', estilo: '' };

    if (chatToggleBtn && chatbotContainer) {
        chatToggleBtn.addEventListener('click', () => {
            const isOpen = chatbotContainer.style.display === 'flex';
            chatbotContainer.style.display = isOpen ? 'none' : 'flex';
            if (!isOpen && chatMessages.children.length === 0) {
                botMessage("¡Hola! 👋 Soy tu asesor de estilo de NOVA. ¿Cómo te llamas?");
                chatStep = 1;
            }
        });
    }

    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', () => {
            chatbotContainer.style.display = 'none';
        });
    }

    if (chatSendBtn && chatInput) {
        chatSendBtn.addEventListener('click', procesarMensajeChat);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') procesarMensajeChat();
        });
    }

    function userMessage(text) {
        chatMessages.innerHTML += `<div class="chat-msg-user">${text}</div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function botMessage(text) {
        chatMessages.innerHTML += `<div class="chat-msg-bot">${text}</div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function procesarMensajeChat() {
        const texto = chatInput.value.trim();
        if (!texto) return;

        userMessage(texto);
        chatInput.value = '';

        setTimeout(() => {
            switch (chatStep) {
                case 1:
                    // Validación de Nombre (debe ser texto, no número)
                    if (!isNaN(texto) || texto.length < 2) {
                        botMessage("Eso no parece un nombre válido. Dime un nombre verdadero, por favor:");
                    } else {
                        userData.nombre = texto;
                        botMessage(`Mucho gusto, ${userData.nombre}. ¿Cuántos años tienes?`);
                        chatStep = 2;
                    }
                    break;
                case 2:
                    // Validación de Edad (debe ser un número razonable)
                    if (isNaN(texto) || Number(texto) <= 0 || Number(texto) > 120) {
                        botMessage("Eso no es una edad o año válido. Por favor, dime cuántos años tienes en números (Ej: 20):");
                    } else {
                        userData.edad = texto;
                        botMessage(`¡Perfecto! ¿Cuál es tu estatura aproximada? (Ej: 1.75m)`);
                        chatStep = 3;
                    }
                    break;
                case 3:
                    // Validación de Estatura (limpiamos la 'm' si la ponen, ej: "1.75m" o "1,75" a número)
                    let estaturaLimpia = parseFloat(texto.replace('m', '').replace(',', '.'));
                    
                    if (isNaN(estaturaLimpia) || estaturaLimpia <= 0.5 || estaturaLimpia > 2.5) {
                        botMessage("Eso no parece una estatura válida. Por favor, escribe un valor claro (Ej: 1.75m o 1.75):");
                    } else {
                        userData.estatura = texto;
                        botMessage(`Entendido. ¿Cómo defines tu estilo al vestir? (Ej: Urbano, Oversize / Baggy, Casual, Elegante)`);
                        chatStep = 4;
                    }
                    break;
                case 4:
                    userData.estilo = texto.toLowerCase();
                    botMessage(`Analizando tus preferencias... 🔍`);
                    
                    setTimeout(() => {
                        if (userData.estilo.includes('baggy') || userData.estilo.includes('oversize') || userData.estilo.includes('urbano')) {
                            botMessage(`¡Te recomiendo totalmente nuestra ropa estilo Baggy y Oversize! Te redirijo ahora mismo a la sección ideal para ti.`);
                            setTimeout(() => { window.location.href = "hombre-baggy.html"; }, 2000);
                        } else if (userData.estilo.includes('mujer') || userData.estilo.includes('vestido')) {
                            botMessage(`¡Tengo excelentes opciones para ti en nuestra sección de mujeres! Redirigiendo...`);
                            setTimeout(() => { window.location.href = "mujer.html"; }, 2000);
                        } else if (userData.estilo.includes('casual') || userData.estilo.includes('elegante') || userData.estilo.includes('hombre')) {
                            botMessage(`¡Tenemos prendas ideales para tu estilo! Te llevo a la tienda principal.`);
                            setTimeout(() => { window.location.href = "hombre.html"; }, 2000);
                        } else {
                            botMessage(`No sé a qué te refieres con eso. No reconozco ese estilo. Intenta con: Urbano, Oversize, Casual o Elegante.`);
                        }
                    }, 1500);
                    break;
                default:
                    botMessage(`¡Ya estás listo para comprar! Si necesitas otra recomendación, abre el chat de nuevo.`);
                    break;
            }
        }, 600);
    }
});

// --- FUNCIÓN UPDATECARTUI (Sidebar) ---
function updateCartUI() {
    const cartBody = document.getElementById('cart-body');
    if (!cartBody) return;

    let cartItems = JSON.parse(localStorage.getItem('nova_cart')) || [];

    let total = 0;
    cartItems.forEach(item => {
        let priceStr = typeof item.price === 'string' ? item.price : String(item.price);
        const precioNumerico = parseInt(priceStr.replace(/[$.]/g, '')) || 0;
        let quantity = Number(item.quantity || 1);
        total += precioNumerico * quantity;
    });

    const totalFormateado = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(total);

    cartBody.innerHTML = cartItems.length === 0 ? '<p style="padding:20px;">Tu bolsa está vacía.</p>' : 
        cartItems.map((item, index) => `
            <div style="padding: 10px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${item.image || ''}" alt="" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                    <div>
                        <h4 style="font-size: 14px; margin: 0;">${item.name || item.title}</h4>
                        <p style="font-size: 12px; color: #666; margin: 0;">${item.price}</p>
                    </div>
                </div>
                <button class="trash-btn" onclick="removeItem(${item.id !== undefined ? item.id : index})" style="border:none; background:none; cursor:pointer; color: red;"><i class="fa-solid fa-trash"></i></button>
            </div>`).join('') + 
        `<div style="padding: 15px; border-top: 2px solid #333;">
            <p style="font-size: 16px; font-weight: bold; margin-bottom: 10px;">Total: ${totalFormateado}</p>
            <button id="checkout-btn" style="width: 100%; padding: 12px; background: #000; color: #fff; border:none; cursor:pointer; font-weight: bold;">
                Finalizar Compra
            </button>
        </div>`;

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            window.location.href = "./carrito.html"; 
        });
    }
}

window.removeItem = (id) => {
    let cartItems = JSON.parse(localStorage.getItem('nova_cart')) || [];
    cartItems = cartItems.filter(item => (item.id !== undefined ? item.id : null) !== id);
    localStorage.setItem('nova_cart', JSON.stringify(cartItems));
    updateCartUI();
    if (document.getElementById('cart-page-items')) {
        location.reload();
    }
};

window.removeFromCartPage = (index) => {
    let cart = JSON.parse(localStorage.getItem('nova_cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('nova_cart', JSON.stringify(cart));
    location.reload();
};

// --- MODO OSCURO ---
const darkModeToggle = document.getElementById('dark-mode-toggle');
const darkModeStyle = document.getElementById('dark-mode-style');

if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    if (darkModeStyle) darkModeStyle.disabled = false;
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            if (darkModeStyle) darkModeStyle.disabled = false;
            localStorage.setItem('darkMode', 'enabled');
        } else {
            if (darkModeStyle) darkModeStyle.disabled = true;
            localStorage.setItem('darkMode', 'disabled');
        }
    });
}

// --- PASARELA DE PAGO SIMULADA ---
function openBankSimulation() {
    const cart = JSON.parse(localStorage.getItem('nova_cart')) || [];
    if (cart.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    const email = document.getElementById('buyer-email')?.value;
    const phone = document.getElementById('buyer-phone')?.value;
    const deliveryMethod = document.getElementById('page-delivery-method')?.value;
    const address = document.getElementById('page-address')?.value;
    const city = document.getElementById('page-city')?.value;

    if (!email || !phone) {
        alert("Por favor, ingresa tu correo electrónico y número de teléfono para enviarte la confirmación.");
        return;
    }

    if (deliveryMethod === 'shipping' && (!address || !city)) {
        alert("Por favor, ingresa la dirección y ciudad para el envío.");
        return;
    }

    const modal = document.getElementById('bank-simulation-modal');
    const bankName = document.getElementById('specific-bank').value;
    document.getElementById('modal-bank-title').innerText = `Pasarela Segura - ${bankName}`;
    
    document.getElementById('sim-step-login').style.display = 'block';
    document.getElementById('sim-step-loading').style.display = 'none';
    document.getElementById('sim-step-success').style.display = 'none';
    
    modal.style.display = 'flex';
}

function closeBankSimulation() {
    document.getElementById('bank-simulation-modal').style.display = 'none';
}

function processBankPayment() {
    const doc = document.getElementById('sim-user-doc').value;
    const pass = document.getElementById('sim-user-pass').value;

    if (!doc || !pass) {
        alert("Por favor, ingresa tu documento y clave dinámica simulada.");
        return;
    }

    document.getElementById('sim-step-login').style.display = 'none';
    document.getElementById('sim-step-loading').style.display = 'block';

    setTimeout(() => {
        document.getElementById('sim-step-loading').style.display = 'none';
        document.getElementById('sim-step-success').style.display = 'block';

        const email = document.getElementById('buyer-email').value;
        const phone = document.getElementById('buyer-phone').value;
        const bankName = document.getElementById('specific-bank').value;

        document.getElementById('success-details').innerHTML = 
            `Tu transacción a través de <b>${bankName}</b> ha sido aprobada exitosamente.<br><br>` +
            `📧 Te hemos enviado el comprobante a: <b>${email}</b><br>` +
            `📱 Te hemos enviado un mensaje de texto (SMS) de confirmación al: <b>${phone}</b>.`;

    }, 3000);
}

function finishAndResetStore() {
    localStorage.removeItem('nova_cart');
    window.location.href = "index.html";
}