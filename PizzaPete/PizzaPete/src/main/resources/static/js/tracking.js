
(() => {
    const API = "http://localhost:8080";

    const token = () => localStorage.getItem("pizza_token");

    const ordersList = document.getElementById("ordersList");
    const message = document.getElementById("trackingMessage");

    // Available delivery steps
    const steps = [
        {
            status: "VALIDEE",
            title: "Confirmed",
            description: "Order received"
        },
        {
            status: "EN_PREPARATION",
            title: "Preparing",
            description: "In the kitchen"
        },
        {
            status: "PRETE",
            title: "Ready",
            description: "Ready for delivery"
        },
        {
            status: "EN_LIVRAISON",
            title: "On the way",
            description: "Out for delivery"
        },
        {
            status: "LIVREE",
            title: "Delivered",
            description: "Enjoy your meal"
        }
    ];

    // Convert backend status into a progress step
    function getStatusIndex(status) {
        const normalized = String(status || "")
            .toUpperCase()
            .trim();

        const statusMap = {
            "VALIDEE": 0,
            "VALIDÉE": 0,
            "CONFIRMEE": 0,
            "CONFIRMÉE": 0,
            "CONFIRMED": 0,

            "EN_PREPARATION": 1,
            "EN PRÉPARATION": 1,
            "PREPARATION": 1,
            "PREPARING": 1,

            "PRETE": 2,
            "PRÊTE": 2,
            "READY": 2,

            "EN_LIVRAISON": 3,
            "EN LIVRAISON": 3,
            "EN_COURS_DE_LIVRAISON": 3,
            "ON_THE_WAY": 3,
            "OUT_FOR_DELIVERY": 3,

            "LIVREE": 4,
            "LIVRÉE": 4,
            "DELIVERED": 4
        };

        return statusMap[normalized] ?? 0;
    }

    // Display readable status
    function getStatusLabel(status) {
        const labels = {
            "VALIDEE": "Confirmed",
            "VALIDÉE": "Confirmed",
            "EN_PREPARATION": "Preparing",
            "PRETE": "Ready",
            "PRÊTE": "Ready",
            "EN_LIVRAISON": "On the way",
            "EN_COURS_DE_LIVRAISON": "On the way",
            "LIVREE": "Delivered",
            "LIVRÉE": "Delivered",
            "ANNULEE": "Cancelled",
            "ANNULÉE": "Cancelled",
            "CANCELLED": "Cancelled"
        };

        const normalized = String(status || "").toUpperCase().trim();

        return labels[normalized] || status || "Unknown";
    }

    // Avoid inserting unescaped backend text into HTML
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    // Format order date
    function formatDate(dateValue) {
        if (!dateValue) return "Date unavailable";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        return date.toLocaleString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    // Format price
    function formatPrice(price) {
        const value = Number(price);

        if (!Number.isFinite(value)) return "Price unavailable";

        return value.toFixed(2) + " DT";
    }

    // Get product name from CatalogItem
    function getProductName(item) {
        const product = item.catalogItem || {};

        return product.name ||
            product.nom ||
            product.title ||
            product.label ||
            product.nomProduit ||
            "Pizza Pete's product";
    }

    // Build products list
    function renderItems(items) {
        if (!Array.isArray(items) || items.length === 0) {
            return `<p class="tracking-date">No product details available.</p>`;
        }

        return `
            <div class="order-products">
                ${items.map(item => `
                    <div class="order-product">
                        <div>
                            <h4>${escapeHTML(getProductName(item))}</h4>
                            <p>Quantity: ${escapeHTML(item.quantity ?? 0)}</p>
                            ${
                                item.customization
                                    ? `<p>${escapeHTML(item.customization)}</p>`
                                    : ""
                            }
                        </div>

                        <strong>${formatPrice(item.unitPrice)}</strong>
                    </div>
                `).join("")}
            </div>
        `;
    }

    // Build delivery progress
    function renderProgress(status) {
        const normalized = String(status || "").toUpperCase().trim();

        const cancelled = [
            "ANNULEE",
            "ANNULÉE",
            "CANCELLED"
        ].includes(normalized);

        const currentIndex = getStatusIndex(status);

        if (cancelled) {
            return `
                <div class="tracking-cancelled">
                    This order has been cancelled.
                </div>
            `;
        }

        return `
            <div class="progress">
                ${steps.map((step, index) => {
                    const active = index <= currentIndex;

                    return `
                        <div class="step ${active ? "active" : ""}">
                            <span class="step-number">
                                ${index < currentIndex ? "✓" : index + 1}
                            </span>

                            <h4>${step.title}</h4>
                            <p>${step.description}</p>
                        </div>
                    `;
                }).join("")}
            </div>
        `;
    }

    // Build one order card
    function renderOrder(order) {
        const status = order.status || "UNKNOWN";

        return `
            <article class="tracking-order">

                <div class="tracking-header">
                    <div>
                        <p class="tracking-label">ORDER DETAILS</p>

                        <h2>Order #${escapeHTML(order.id)}</h2>

                        <p class="tracking-date">
                            ${formatDate(order.createdAt)}
                        </p>
                    </div>

                    <span class="status">
                        ${escapeHTML(getStatusLabel(status))}
                    </span>
                </div>

                <div class="tracking-divider"></div>

                <div class="order-information">
                    <div>
                        <p class="tracking-label">TOTAL PRICE</p>
                        <h3>${formatPrice(order.totalPrice)}</h3>
                    </div>

                    <div>
                        <p class="tracking-label">DELIVERY ADDRESS</p>
                        <p>${escapeHTML(order.deliveryAddress || "Address unavailable")}</p>
                    </div>
                </div>

                <div class="tracking-divider"></div>

                <div class="progress-heading">
                    <h3>Ordered products</h3>
                </div>

                ${renderItems(order.items)}

                <div class="tracking-divider"></div>

                <div class="progress-heading">
                    <h3>Delivery progress</h3>
                    <p>Current status: ${escapeHTML(getStatusLabel(status))}</p>
                </div>

                ${renderProgress(status)}

            </article>
        `;
    }

    // Load orders from backend
    async function loadOrders() {
        if (!token()) {
            window.location.href =
                "auth.html?next=" + encodeURIComponent("tracking.html");
            return;
        }

        try {
            message.textContent = "Loading your orders...";
            message.style.display = "block";

            const response = await fetch(`${API}/api/orders/my-orders`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token()}`,
                    "Content-Type": "application/json"
                }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem("pizza_token");

                window.location.href =
                    "auth.html?next=" + encodeURIComponent("tracking.html");

                return;
            }

            if (!response.ok) {
                throw new Error("Unable to load your orders.");
            }

            const orders = await response.json();

            if (!Array.isArray(orders) || orders.length === 0) {
                ordersList.innerHTML = "";

                message.textContent =
                    "You haven't placed any orders yet.";

                return;
            }

            message.style.display = "none";

            ordersList.innerHTML = orders
                .map(order => renderOrder(order))
                .join("");

        } catch (error) {
            console.error("Tracking error:", error);

            message.textContent =
                "Unable to load your orders. Please check your connection and try again.";

            message.style.display = "block";
        }
    }

    // Start page
    loadOrders();

})();
