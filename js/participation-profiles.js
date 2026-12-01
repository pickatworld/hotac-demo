document.addEventListener("DOMContentLoaded", function () {
    var profiles = {
        holding: {
            name: "الشركة القابضة للسياحة والفنادق",
            image: "holding.jpg",
            description: "تستثمر الشركة في صناديق التمويل والتنمية والاستثمار العقاري والسياحي، وتشارك مع إيجوث ومصر للسياحة في هوتاك للتنمية السياحية والعقارية.",
            contacts: [
                ["رئيس مجلس الإدارة", "ماجد المنشاوي"],
                ["العضو المنتدب التنفيذي", "عمرو عطية"],
                ["العنوان", "4 شارع أمريكا اللاتينية، جاردن سيتي، القاهرة"],
                ["الهاتف", "+20 2 27940036"],
                ["البريد الإلكتروني", "info@hotac.com.eg"]
            ]
        },
        egoth: {
            name: "الشركة المصرية العامة للسياحة والفنادق (إيجوث)",
            image: "egoth.jpg",
            description: "تضم مساهمات إيجوث شركات تعمل في الصرافة والفنادق والتنمية السياحية وإدارة المراسي والمنتجعات.",
            contacts: [
                ["رئيس مجلس الإدارة", "حمدي محمد رشاد عبد العزيز"],
                ["العضو المنتدب التنفيذي", "شريف صلاح الدين بنداري"],
                ["العنوان", "4 شارع أمريكا اللاتينية، جاردن سيتي، القاهرة"],
                ["الهاتف", "24825635 – 27927402"],
                ["البريد الإلكتروني", "info@egoth.com.eg"],
                ["الموقع الإلكتروني", "www.egoth.com.eg"]
            ]
        },
        "misr-hotels": {
            name: "شركة مصر للفنادق",
            image: "misr-hotels.jpg",
            description: "تستثمر الشركة في شركات سياحية وفندقية ومشروعات في الغردقة وشرم الشيخ وجنوب سيناء والواحات.",
            contacts: [
                ["رئيس مجلس الإدارة", "حسين رضوان إبراهيم رضوان"],
                ["العضو المنتدب التنفيذي", "عبد العزيز عيد"],
                ["العنوان", "28 شارع حسين واصفي، الدقي، الجيزة"],
                ["الهاتف", "23911227"],
                ["البريد الإلكتروني", "info@misrhotels.com.eg"],
                ["الموقع الإلكتروني", "www.misrhotels.com.eg"]
            ]
        },
        "misr-tourism": {
            name: "شركة مصر للسياحة",
            image: "misr-tourism.jpg",
            description: "تساهم الشركة في شركة مصر سيناء للسياحة، التي تشمل أصولها فنادق وقرى سياحية في جنوب سيناء وطابا ورأس سدر.",
            contacts: [
                ["رئيس مجلس الإدارة", "عبد الفتاح صفوت"],
                ["العضو المنتدب التنفيذي", "أحمد طه العسقلاني"],
                ["العنوان", "برج مصر للسياحة، ميدان العباسية، و1 شارع طلعت حرب، القاهرة"],
                ["الهاتف", "24825635 – 27927402"],
                ["البريد الإلكتروني", "tourism@misrtravel.net"],
                ["الموقع الإلكتروني", "misrtravelco.net"]
            ]
        },
        "sound-light": {
            name: "شركة مصر للصوت والضوء والتنمية السياحية",
            image: "sound-light.jpg",
            description: "تعرض صفحة الشركة الرسمية بياناتها التعريفية والتواصلية، ولا تتضمن قائمة تفصيلية بمساهمات في شركات مشتركة.",
            contacts: [
                ["رئيس مجلس الإدارة", "وعد الله محمد أبو العلا"],
                ["العضو المنتدب التنفيذي", "محمد عبد العزيز جودة السيد"],
                ["العنوان", "ميدان أبو الهول، نزلة السمان، الهرم، الجيزة"],
                ["الهاتف", "33857320 – 33852880 – 35876734"],
                ["البريد الإلكتروني", "info@soundandlight.com.eg"],
                ["الموقع الإلكتروني", "www.soundandlight.com.eg"]
            ]
        },
        mamoura: {
            name: "شركة المعمورة للتعمير والتنمية السياحية",
            image: "mamoura.jpg",
            description: "تساهم الشركة في شركة زهراء المعادي للاستثمار والتعمير، وتغطي أنشطتها مجالات التعمير والتنمية العقارية والإسكان والسياحة.",
            contacts: [
                ["رئيس مجلس الإدارة", "عمرو أحمد يوسف سيد"],
                ["العضو المنتدب التنفيذي", "سالم جابر سالم سيد"],
                ["العنوان", "8 شارع مصطفى كامل، سموحة، الإسكندرية"],
                ["الهاتف", "034284253"],
                ["البريد الإلكتروني", "info@elmaamoura.com"],
                ["الموقع الإلكتروني", "www.elmaamoura.com"]
            ]
        },
        "joint-hotels": {
            name: "فنادق الشركات المشتركة",
            description: "مجموعة من الفنادق والمنتجعات الواردة ضمن مشروعات الشركات المشتركة.",
            gallery: [
                ["joint-hotel-1.jpg", "فندق من مشروعات الشركات المشتركة"],
                ["joint-hotel-2.jpg", "منشأة فندقية تابعة لمشروعات مشتركة"],
                ["joint-hotel-3.jpg", "فندق سياحي من أصول الشركات المشتركة"]
            ]
        }
    };

    var englishProfiles = {
        holding: {
            name: "The Holding Company for Tourism and Hotels",
            description: "The company invests in financing, development, real estate and tourism ventures, and partners with EGOTH and Misr Tourism in HOTAC for Tourism and Real Estate Development.",
            contacts: [
                ["Chairman", "Majed El-Menshawy"],
                ["Managing Director", "Amr Attia"],
                ["Address", "4 Latin America Street, Garden City, Cairo"],
                ["Telephone", "+20 2 27940036"],
                ["Email", "info@hotac.com.eg"]
            ]
        },
        egoth: {
            name: "Egyptian General Company for Tourism and Hotels (EGOTH)",
            description: "EGOTH's investments include companies operating in foreign exchange, hotels, tourism development, marina management and resorts.",
            contacts: [
                ["Chairman", "Hamdy Mohamed Rashad Abdel Aziz"],
                ["Managing Director", "Sherif Salah El-Din Bendary"],
                ["Address", "4 Latin America Street, Garden City, Cairo"],
                ["Telephone", "24825635 – 27927402"],
                ["Email", "info@egoth.com.eg"],
                ["Website", "www.egoth.com.eg"]
            ]
        },
        "misr-hotels": {
            name: "Misr Hotels Company",
            description: "The company invests in tourism and hospitality companies and projects in Hurghada, Sharm El Sheikh, South Sinai and the oases.",
            contacts: [
                ["Chairman", "Hussein Radwan Ibrahim Radwan"],
                ["Managing Director", "Abdel Aziz Eid"],
                ["Address", "28 Hussein Wasfi Street, Dokki, Giza"],
                ["Telephone", "23911227"],
                ["Email", "info@misrhotels.com.eg"],
                ["Website", "www.misrhotels.com.eg"]
            ]
        },
        "misr-tourism": {
            name: "Misr Tourism Company",
            description: "The company invests in Misr Sinai Tourism, whose assets include hotels and resorts in South Sinai, Taba and Ras Sidr.",
            contacts: [
                ["Chairman", "Abdel Fattah Safwat"],
                ["Managing Director", "Ahmed Taha El-Asqalani"],
                ["Address", "Misr Tourism Tower, Abbassia Square, and 1 Talaat Harb Street, Cairo"],
                ["Telephone", "24825635 – 27927402"],
                ["Email", "tourism@misrtravel.net"],
                ["Website", "misrtravelco.net"]
            ]
        },
        "sound-light": {
            name: "Misr Sound and Light and Tourism Development Company",
            description: "The official company page provides company and contact information, but does not list detailed joint-company investments.",
            contacts: [
                ["Chairman", "Waad Allah Mohamed Abou El-Ela"],
                ["Managing Director", "Mohamed Abdel Aziz Gouda El-Sayed"],
                ["Address", "Abu El-Houl Square, Nazlet El-Samman, Giza"],
                ["Telephone", "33857320 – 33852880 – 35876734"],
                ["Email", "info@soundandlight.com.eg"],
                ["Website", "www.soundandlight.com.eg"]
            ]
        },
        mamoura: {
            name: "Mamoura for Development and Tourism Development",
            description: "The company invests in Zahraa El Maadi Investment and Development and operates in urban development, real estate, housing and tourism.",
            contacts: [
                ["Chairman", "Amr Ahmed Youssef Sayed"],
                ["Managing Director", "Salem Gaber Salem Sayed"],
                ["Address", "8 Mostafa Kamel Street, Smouha, Alexandria"],
                ["Telephone", "034284253"],
                ["Email", "info@elmaamoura.com"],
                ["Website", "www.elmaamoura.com"]
            ]
        },
        "joint-hotels": {
            name: "Hotels of Joint-Venture Companies",
            description: "A selection of hotels and resorts listed among joint-venture projects.",
            gallery: [
                ["joint-hotel-1.jpg", "Hotel in a joint-venture project"],
                ["joint-hotel-2.jpg", "Hospitality property in a joint-venture project"],
                ["joint-hotel-3.jpg", "Tourism hotel among joint-venture assets"]
            ]
        }
    };
    var englishInvestments = {
        holding: {
            title: "Holding Company investments in joint ventures",
            entries: [
                ["Egypt Fund for Finance and Investment", "12.5%", ["Capital: EGP 100 million", "HOTAC investment: EGP 12.5 million"], "Establishes and manages diversified investment funds, with fund terms of up to 10 years according to the available information."],
                ["South Valley Development Company", "0.2%", ["Capital: EGP 35 million", "HOTAC investment: EGP 70,000"], "Land reclamation and agriculture, as well as renewable energy, livestock and fisheries."],
                ["Alexandria Development and Urban Investment Company", "5.52%", ["Authorized capital: EGP 10 billion"], "Real estate and tourism investments, hotel and resort operations, and development and marketing of land and industrial areas."],
                ["Upper Egypt Investment Company", "20.54%", ["Capital: EGP 50 million", "Shares: 102,677"], "Projects include food and juice manufacturing companies and education services in Upper Egypt governorates."],
                ["HOTAC for Tourism and Real Estate Development", "Stake distribution", ["HOTAC: 50.13%", "EGOTH: 46.90%", "Misr Tourism: 2.92%", "Issued and paid-up capital: EGP 171 million"], "Focuses on hotels, resorts and real estate development."]
            ]
        },
        egoth: {
            title: "Joint ventures in which EGOTH invests",
            inactiveTitle: "Companies in liquidation or inactive according to the official website",
            entries: [
                ["Misr Exchange Company", "2.272%", ["Capital: EGP 55 million", "EGOTH investment: EGP 1.25 million"], "Buys and sells foreign currencies, with branches in several cities and resorts."],
                ["Misr Aswan Tourism Company", "EGOTH 19.54%", ["Misr Hotels investment: 3.7%", "Capital: EGP 52.4 million"], "Assets include Tut Amun Village in Aswan and Nefertari Hotel in Abu Simbel."],
                ["Upper Egypt Tourism and Real Estate Development Company", "EGOTH 21.18%", ["HOTAC investment: EGP 5.5 million", "EGOTH investment: EGP 24.354 million"], "Establishes and manages hotels and related activities, and develops floating hotels in Assiut."],
                ["Arab Company for Tourism and Hotels Investment (ASHI)", "71.3%", ["Capital: EGP 140 million", "EGOTH investment: EGP 99.82 million"], "Projects include Novotel Cairo Airport and Steigenberger Luxor."],
                ["Tourism Development Company", "70.610%", ["EGOTH investment: EGP 45.904 million"], "Establishes hotels and tourism housing projects."],
                ["Ismailia Tourism Company", "25.3%", ["Capital: EGP 12 million", "EGOTH investment: EGP 3.036 million"], "Projects include Mercure Ismailia."],
                ["Abu Dhabi Tourism Investments Company", "EGOTH 2.370%", ["Misr Hotels investment: 2.7%", "Capital: EGP 248 million"], "Projects include Mercure and Sofitel hotels in Hurghada, Cairo and Sharm El Sheikh."],
                ["Montaza Tourism and Investment Company", "50%", ["Capital: EGP 100 million", "EGOTH investment: EGP 50 million"], "Develops and operates the Montaza area and integrated tourism development projects."],
                ["Luxor Tourist Marinas Company", "1%", ["Capital: EGP 100 million", "EGOTH investment: EGP 1 million"], "Establishes and operates Nile marinas, floating hotels and yacht marinas."],
                ["Taba Tourism Development Company", "12.5%", ["Capital: EGP 294 million"], "Tourism and hotel investment activities, including the Riviera tourism center."],
                ["Marasi Hotel and Tourism Services and Supplies Company", "15.41%", ["Capital: EGP 4 million", "EGOTH investment: EGP 616,500"], "Owns and manages tourist marinas."]
            ],
            inactive: [
                ["Marasi Services, Hotels and Tourism Equipment Company", "In liquidation", ["Capital: EGP 4 million", "Investment: EGP 616,500", "Stake: 15.413%"], "The company website lists land of 183,794 m² in El Madamoud, Luxor."],
                ["Egyptian Swiss Hotels Company (ASMOT)", "Inactive", ["Capital: EGP 100,000", "Stake: 10%"], ""],
                ["Middle East Tourism Investments Company", "Inactive", ["Capital: EGP 3.5 million", "Investment: EGP 1.2 million", "Stake: 34.3%"], ""],
                ["Triad Egypt Hotels Company", "Inactive", ["Capital: EGP 100,000", "Investment: EGP 50,000", "Stake: 50%"], ""]
            ]
        },
        "misr-hotels": {
            title: "Joint ventures in which Misr Hotels invests",
            entries: [
                ["Abu Dhabi Tourism Investments Company", "2.72%", ["Capital: EGP 248 million", "Misr Hotels investment: EGP 6.75 million"], "Hotel projects include Mercure Sphinx, Mercure Hurghada and Mövenpick Sharm El Sheikh."],
                ["Misr Sinai Tourism Company", "1.5%", ["Misr Hotels and Misr Tourism each hold 1.5%", "Capital: EGP 12 million"], "Listed assets include Saint Catherine Tourist Village, Salah El-Din Hotel in Taba and Ras Sidr Village."],
                ["Rowad El Wahat Tourism Development Company", "3.92%", ["Capital: EGP 25.5 million", "Investment: EGP 1 million"], "Projects include Rowad Hotel and tourism sites in the New Valley oases."]
            ]
        },
        "misr-tourism": {
            title: "Joint ventures in which Misr Tourism invests",
            entries: [
                ["Misr Sinai Tourism Company", "1.5%", ["Capital: EGP 12 million", "Misr Tourism investment: EGP 1.085 million"], "Company assets include Saint Catherine Hotel and Salah El-Din Hotel in Taba."]
            ]
        },
        mamoura: {
            title: "Joint ventures in which Mamoura invests",
            entries: [
                ["Zahraa El Maadi Investment and Development Company", "6.3%", ["Capital: EGP 50 million", "Investment: EGP 3.158 million"], "Activities include urban development, real estate and housing, with projects in Sheikh Zayed."]
            ]
        },
        "sound-light": {
            title: "Available information",
            notice: "The official company page provides company information but does not list detailed joint ventures or investment stakes."
        },
        "joint-hotels": {
            title: "Hotels associated with joint-venture companies",
            entries: [
                ["ASHI", "", ["Steigenberger Achti Resort", "Novotel Cairo Airport"], ""],
                ["Abu Dhabi Tourism Investments Company", "", ["Sofitel Legend Sphinx", "Mövenpick Sharm El Sheikh", "Mercure Hurghada"], ""],
                ["Ismailia Tourism Company", "", ["Mercure Ismailia"], ""],
                ["Tourism Development Company", "", ["Steigenberger Pyramids"], ""],
                ["Taba Tourism Development Company", "", ["Steigenberger and Nelson Village, Taba", "Mövenpick Taba"], ""],
                ["Legacy Hotels and Tourism Projects", "", ["Sofitel Old Cataract", "Sofitel Winter Palace", "Steigenberger Cecil Alexandria", "Steigenberger El Tahrir", "Marriott Mena House and Cairo Marriott", "Mövenpick Aswan"], ""],
                ["HOTAC for Tourism and Real Estate Development", "", ["Jaz Asila Resort, Marsa Alam"], ""]
            ]
        }
    };
    var isEnglish = document.documentElement.lang === "en";
    var labels = isEnglish ? {
        affiliations: "Affiliates",
        contacts: "Contact Information",
        notFound: "The requested company data could not be found."
    } : {
        affiliations: "الشركات المشاركة",
        contacts: "بيانات التواصل",
        notFound: "تعذر العثور على بيانات الشركة المطلوبة."
    };

    var main = document.querySelector("[data-participation-profile]");
    if (!main) {
        return;
    }

    var profile = profiles[main.getAttribute("data-participation-profile")];
    if (!profile) {
        main.prepend(document.createTextNode(labels.notFound));
        return;
    }

    if (isEnglish) {
        var translatedProfile = englishProfiles[main.getAttribute("data-participation-profile")];
        Object.keys(translatedProfile).forEach(function (key) {
            profile[key] = translatedProfile[key];
        });
    }

    var createElement = function (tag, className, text) {
        var element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text) {
            element.textContent = text;
        }
        return element;
    };

    var intro = createElement("section", "participation-company-intro");
    var identity = createElement("div", "participation-company-identity");

    if (profile.image) {
        var image = document.createElement("img");
        image.className = "participation-company-logo";
        image.src = "../img/img-hotac/participations/" + profile.image;
        image.alt = (isEnglish ? "Logo: " : "شعار ") + profile.name;
        image.loading = "lazy";
        identity.appendChild(image);
    }

    var identityText = createElement("div", "participation-company-copy");
    identityText.appendChild(createElement("span", "section-badge", labels.affiliations));
    identityText.appendChild(createElement("h1", "", profile.name));
    identityText.appendChild(createElement("p", "", profile.description));
    identity.appendChild(identityText);
    intro.appendChild(identity);

    if (profile.contacts && profile.contacts.length) {
        var contactCard = createElement("section", "participation-contact-card");
        contactCard.appendChild(createElement("h2", "", labels.contacts));
        var tableWrapper = createElement("div", "table-responsive");
        var table = createElement("table", "table table-bordered participation-contact-table");
        var body = createElement("tbody", "");

        profile.contacts.forEach(function (contact) {
            var row = createElement("tr", "");
            row.appendChild(createElement("th", "", contact[0]));
            var valueCell = createElement("td", "");
            var value = contact[1];
            var link;
            if (value.indexOf("@") !== -1) {
                link = document.createElement("a");
                link.href = "mailto:" + value;
            } else if (value.indexOf("www.") === 0 || value.indexOf("misrtravelco.net") === 0) {
                link = document.createElement("a");
                link.href = "https://" + value;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
            if (link) {
                link.textContent = value;
                valueCell.appendChild(link);
            } else {
                valueCell.textContent = value;
            }
            row.appendChild(valueCell);
            body.appendChild(row);
        });

        table.appendChild(body);
        tableWrapper.appendChild(table);
        contactCard.appendChild(tableWrapper);
        intro.appendChild(contactCard);
    }

    if (profile.gallery && profile.gallery.length) {
        var gallery = createElement("div", "participation-photo-gallery");
        profile.gallery.forEach(function (photo) {
            var figure = createElement("figure", "");
            var image = document.createElement("img");
            image.src = "../img/img-hotac/participations/" + photo[0];
            image.alt = photo[1];
            image.loading = "lazy";
            figure.appendChild(image);
            gallery.appendChild(figure);
        });
        intro.appendChild(gallery);
    }

    main.insertBefore(intro, main.firstChild);

    if (isEnglish) {
        var investments = englishInvestments[main.getAttribute("data-affiliate-details")];
        if (investments) {
            var group = createElement("section", "participation-group");
            var heading = createElement("header", "participation-group-heading");
            var headingCopy = createElement("div", "");
            headingCopy.appendChild(createElement("span", "section-badge", "Affiliates"));
            headingCopy.appendChild(createElement("h2", "", investments.title));
            heading.appendChild(headingCopy);
            group.appendChild(heading);

            if (investments.notice) {
                var notice = createElement("div", "participation-notice");
                notice.innerHTML = '<i class="fa-solid fa-circle-info" aria-hidden="true"></i>';
                notice.appendChild(createElement("p", "", investments.notice));
                group.appendChild(notice);
            }

            function appendInvestmentCards(entries, muted) {
                var grid = createElement("div", "participation-grid");
                entries.forEach(function (entry) {
                    var card = createElement("article", muted ? "participation-card participation-card-muted" : "participation-card");
                    var cardHeading = createElement("div", "participation-card-heading");
                    cardHeading.appendChild(createElement("h3", "", entry[0]));
                    cardHeading.appendChild(createElement("span", muted ? "participation-status" : "participation-rate", entry[1]));
                    card.appendChild(cardHeading);
                    if (entry[2].length) {
                        var metrics = createElement("div", "participation-metrics");
                        entry[2].forEach(function (metric) {
                            metrics.appendChild(createElement("span", "", metric));
                        });
                        card.appendChild(metrics);
                    }
                    if (entry[3]) {
                        card.appendChild(createElement("p", "", entry[3]));
                    }
                    grid.appendChild(card);
                });
                group.appendChild(grid);
            }

            if (investments.entries) {
                appendInvestmentCards(investments.entries, false);
            }
            if (investments.inactive && investments.inactive.length) {
                group.appendChild(createElement("h3", "h5 text-muted mt-4", investments.inactiveTitle));
                appendInvestmentCards(investments.inactive, true);
            }
            main.appendChild(group);
        }
    }
});
