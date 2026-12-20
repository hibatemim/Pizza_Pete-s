const tokenKey = "pizza_token";

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        menuToggle.textContent =
            navLinks.classList.contains("active") ? "âœ•" : "â˜°";
    });
}

// FERMER LE MENU APRÃˆS UN CLIC

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("active");

        if (menuToggle) {
            menuToggle.textContent = "â˜°";
        }
    });
});

// ANIMATIONS AU SCROLL

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Keep the navigation in sync with the JWT set by the sign-in page.
function syncAccountNavigation() {
    const signedIn = Boolean(localStorage.getItem(tokenKey));
    document.querySelectorAll(".nav-actions").forEach(actions => {
        let login = actions.querySelector(".login-link");
        let profile = actions.querySelector(".profile-link");
        let logout = actions.querySelector(".web-signout");
        if (signedIn) {
            login?.remove();
            if (!profile) {
                profile = document.createElement("a");
                profile.href = "/profile.html";
                profile.className = "profile-link";
                profile.textContent = "Profile";
                actions.insertBefore(profile, actions.querySelector(".menu-toggle") || null);
            }
            if (!logout) {
                logout = document.createElement("button");
                logout.type = "button";
                logout.className = "web-signout";
                logout.textContent = "Sign out";
                logout.onclick = () => { localStorage.removeItem(tokenKey); location.href = "/index.html"; };
                actions.insertBefore(logout, actions.querySelector(".menu-toggle") || null);
            }
        } else {
            profile?.remove();
            logout?.remove();
            if (!login) {
                login = document.createElement("a");
                login.href = "/auth.html";
                login.className = "login-link";
                login.textContent = "Sign in / Sign Up";
                actions.insertBefore(login, actions.querySelector(".menu-toggle") || null);
            }
        }
    });
}
syncAccountNavigation();

const pizzaThemeStorageKey = "pizza_theme_mode";
function applyPizzaTheme(theme) {
    const selected = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = selected;
    if (document.body) document.body.dataset.theme = selected;
    const button = document.querySelector("[data-theme-toggle]");
    if (button) {
        button.textContent = selected === "dark" ? "â˜€" : "â˜¾";
        button.setAttribute("aria-label", selected === "dark" ? "Switch to light theme" : "Switch to dark theme");
        button.title = selected === "dark" ? "Light theme" : "Dark theme";
    }
}
function installPizzaThemeToggle() {
    let button = document.querySelector("[data-theme-toggle]");
    if (!button) {
        const host = document.querySelector(".nav-actions") || document.querySelector(".navbar");
        if (!host) return;
        button = document.createElement("button");
        button.type = "button";
        button.className = "theme-toggle";
        button.dataset.themeToggle = "";
        host.insertBefore(button, host.querySelector(".menu-toggle") || null);
    }
    button.onclick = () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem(pizzaThemeStorageKey, next);
        applyPizzaTheme(next);
    };
    applyPizzaTheme(localStorage.getItem(pizzaThemeStorageKey) || "light");
}
installPizzaThemeToggle();

