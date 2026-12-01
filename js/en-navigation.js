document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector("[data-en-navigation]");
    if (!header) {
        return;
    }

    var currentFile = window.location.pathname.split("/").pop();
    var pagePath = currentFile.replace(/-en\.html$/, ".html");
    var inSubdirectory = /\/(subsidiaries|participations)\//.test(window.location.pathname);
    var root = inSubdirectory ? "../" : "";
    var subsidiaryPages = [
        ["egoth", "EGOTH"],
        ["misr-tourism", "Misr Tourism"],
        ["misr-hotels", "Misr Hotels"],
        ["mamoura", "Mamoura for Development and Construction"],
        ["sound-light", "Misr Sound and Light"],
        ["fashion", "Haute Couture Houses"],
        ["manufactures", "Egyptian Manufactures"],
        ["fabas", "FAPAS Timber Trading"],
        ["omar-effendi", "Omar Effendi"]
    ];
    var participationPages = [
        ["holding", "Holding Company"],
        ["egoth", "EGOTH"],
        ["misr-hotels", "Misr Hotels"],
        ["misr-tourism", "Misr Tourism"],
        ["sound-light", "Sound and Light"],
        ["mamoura", "Mamoura"]
    ];
    var subsidiaryLinks = subsidiaryPages.map(function (page) {
        return '<li><a class="dropdown-item" href="' + root + 'subsidiaries/' + page[0] + '-en.html">' + page[1] + "</a></li>";
    }).join("");
    var participationLinks = participationPages.map(function (page) {
        return '<li><a class="dropdown-item" href="' + root + 'participations/' + page[0] + '-en.html">' + page[1] + " Affiliations</a></li>";
    }).join("");

    header.innerHTML =
        '<div class="top-bar py-2 d-none d-xl-block"><div class="container-fluid max-w-7xl"><div class="row align-items-center">' +
        '<div class="col-md-8"><div class="d-flex align-items-center gap-4"><a href="tel:+20227940036"><i class="fa-solid fa-phone text-warning me-2"></i>+20 (2) 27940036</a><a href="mailto:info@hotac.com.eg"><i class="fa-solid fa-envelope text-warning me-2"></i>info@hotac.com.eg</a></div></div>' +
        '<div class="col-md-4 text-end"><a class="social-btn" href="https://www.facebook.com/p/%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9-%D8%A7%D9%84%D9%82%D8%A7%D8%A8%D8%B6%D8%A9-%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D9%81%D9%86%D8%A7%D8%AF%D9%82-61567337422760/" aria-label="Facebook" rel="noopener noreferrer"><i class="fa-brands fa-facebook-f"></i></a><a class="social-btn" href="https://eg.linkedin.com/company/holding-company-for-tourism-hotels-&-cinema" aria-label="LinkedIn" rel="noopener noreferrer"><i class="fa-brands fa-linkedin-in"></i></a><a class="social-btn language-nav-link" href="' + pagePath + '" lang="ar" aria-label="View this page in Arabic">عربي</a></div>' +
        '</div></div></div>' +
        '<nav class="navbar navbar-expand-xl navbar-custom home-navbar" id="hotacNavbar"><div class="container-fluid px-lg-4">' +
        '<a class="navbar-brand-box" href="' + root + 'index-en.html"><img src="' + root + 'img/img-hotac/logo/logo-e1612359389425-150x150.png" alt="HOTAC logo"><h4 class="m-0 fw-bold">HOTAC</h4></a>' +
        '<button class="navbar-toggler ms-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Open navigation menu"><span class="menu-toggle-icons" aria-hidden="true"><i class="fa-solid fa-bars menu-toggle-open"></i><i class="fa-solid fa-xmark menu-toggle-close"></i></span><span class="visually-hidden">Menu</span></button>' +
        '<div class="collapse navbar-collapse px-3" id="navbarCollapse"><ul class="navbar-nav hotac-main-navigation ms-auto p-3 p-lg-0 align-items-lg-center">' +
        '<li class="nav-item"><a class="nav-link" href="' + root + 'index-en.html#home"><i class="fa-solid fa-house"></i> Home</a></li>' +
        '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="' + root + 'about-en.html" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa-solid fa-building"></i> About</a><ul class="dropdown-menu"><li><a class="dropdown-item" href="' + root + 'about-en.html">About HOTAC</a></li><li><a class="dropdown-item" href="' + root + 'financial-en.html">Financial Statements</a></li></ul></li>' +
        '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="' + root + 'assets-en.html" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa-solid fa-city"></i> Assets</a><ul class="dropdown-menu"><li><a class="dropdown-item" href="' + root + 'assets-en.html#hotels">Hotels</a></li><li><a class="dropdown-item" href="' + root + 'assets-en.html#restaurants">Restaurants</a></li><li><a class="dropdown-item" href="' + root + 'assets-en.html#lands">Land</a></li><li><a class="dropdown-item" href="' + root + 'investments-en.html#projects">Projects</a></li></ul></li>' +
        '<li class="nav-item"><a class="nav-link" href="' + root + 'companies-en.html"><i class="fa-solid fa-sitemap"></i> Companies</a></li>' +
        '<li class="nav-item"><a class="nav-link" href="' + root + 'investments-en.html"><i class="fa-solid fa-chart-line"></i> Investments</a></li>' +
        '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="' + root + 'participations-en.html" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa-solid fa-handshake"></i> Affiliates</a><ul class="dropdown-menu">' + participationLinks + "</ul></li>" +
        '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="' + root + 'companies-en.html" data-bs-toggle="dropdown" aria-expanded="false">Subsidiaries</a><ul class="dropdown-menu">' + subsidiaryLinks + "</ul></li>" +
        '<li class="nav-item d-xl-none"><a class="nav-link language-nav-link" href="' + pagePath + '" lang="ar">عربي</a></li>' +
        '<li class="nav-item"><a class="nav-link" href="' + root + 'contact-en.html"><i class="fa-solid fa-envelope"></i> Contact</a></li>' +
        "</ul></div></div></nav>";
});
