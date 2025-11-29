// site.js
document.addEventListener("DOMContentLoaded", () => {
  // ===== MOBILE NAV TOGGLE =====
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks  = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    // hide links on load for mobile
    if (window.innerWidth <= 768) {
      navLinks.style.display = "none";
    }

    navToggle.addEventListener("click", () => {
      // IMPORTANT: use "open" (matches your CSS: .nav-links.open)
      const isNowOpen = navLinks.classList.toggle("open");

      // animate the burger into an X (matches .nav-toggle.is-open in CSS)
      navToggle.classList.toggle("is-open", isNowOpen);

      if (window.innerWidth <= 768) {
        navLinks.style.display = isNowOpen ? "flex" : "none";
      } else {
        navLinks.style.display = "flex";
      }
    });

    // on resize, keep things sane
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        navLinks.style.display = "flex";
      } else if (!navLinks.classList.contains("open")) {
        navLinks.style.display = "none";
      }
    });
  }

  // ===== SEARCH OVERLAY =====
  const searchToggle   = document.getElementById("search-toggle");
  const searchOverlay  = document.getElementById("search-overlay");
  const searchClose    = searchOverlay
    ? searchOverlay.querySelector(".search-close")
    : null;
  const searchInput    = searchOverlay
    ? searchOverlay.querySelector('input[type="text"]')
    : null;

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add("search-open");
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove("search-open");
  }

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener("click", openSearch);

    if (searchClose) {
      searchClose.addEventListener("click", closeSearch);
    }

    searchOverlay.addEventListener("click", (e) => {
      if (e.target === searchOverlay) closeSearch();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSearch();
    });
  }

  // ===== SIMPLE KEYWORD SEARCH ROUTING =====
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;

      const query = searchInput.value.trim().toLowerCase();
      if (!query) return;

      if (query.includes("shop") || query.includes("buy")) {
        window.location.href = "shop.html";
      } else if (query.includes("collection")) {
        window.location.href = "collection.html";
      } else if (query.includes("about") || query.includes("designer")) {
        window.location.href = "about.html";
      } else if (query.includes("customer") || query.includes("care")) {
        window.location.href = "customer-care.html";
      } else if (query.includes("contact")) {
        window.location.href = "index.html#contact";
      } else {
        alert(
          "Try searching for: shop, collection, about, customer care, or contact."
        );
      }

      closeSearch();
    });
  }
});
