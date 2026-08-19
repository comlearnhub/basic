const nav = document.getElementById("categoryNav");
const grid = document.getElementById("categoryGrid");
const details = document.getElementById("detailsPanel");
const title = document.getElementById("sectionTitle");
const count = document.getElementById("courseCount");
const search = document.getElementById("searchInput");

const sidebar = document.querySelector(".sidebar");
const mobileMenu = document.getElementById("mobileMenu");

let activeId = null;


// ========================================
// MOBILE SIDEBAR
// ========================================

function openSidebar() {
    sidebar.classList.add("open");
}

function closeSidebar() {
    sidebar.classList.remove("open");
}

function toggleSidebar() {
    sidebar.classList.toggle("open");
}


// Mobile menu button
if (mobileMenu) {

    mobileMenu.addEventListener("click", function (e) {

        e.stopPropagation();

        toggleSidebar();

    });

}


// ========================================
// SIDEBAR CATEGORY
// ========================================

function renderNav() {

    nav.innerHTML = categories.map(c => `

        <button
            class="nav-item ${c.id === activeId ? "active" : ""}"
            data-id="${c.id}">

            <span class="nav-icon">
                ${c.icon}
            </span>

            <span>
                ${c.name}
            </span>

        </button>

    `).join("");


    nav.querySelectorAll(".nav-item").forEach(button => {

        button.addEventListener("click", function () {

            const id = this.dataset.id;

            showCategory(id);

            // IMPORTANT
            // Mobile par category select hote hi sidebar hide
            closeSidebar();

        });

    });

}


// ========================================
// CATEGORY CARDS
// ========================================

function renderCards(list = categories) {

    grid.innerHTML = list.map(c => `

        <article
            class="category-card"
            data-id="${c.id}">

            <div class="cat-icon">
                ${c.icon}
            </div>

            <h3>
                ${c.name}
            </h3>

            <p>
                ${c.desc}
            </p>

            <div class="card-bottom">

                <span>
                    ${c.courses.length} courses
                </span>

                <span class="arrow">
                    →
                </span>

            </div>

        </article>

    `).join("");


    grid.querySelectorAll(".category-card")
        .forEach(card => {

            card.addEventListener("click", function () {

                const id =
                    this.dataset.id;

                showCategory(id);

                // Mobile sidebar close
                closeSidebar();

            });

        });


    count.textContent =
        `${list.length} categories`;
}


// ========================================
// SHOW CATEGORY
// ========================================

function showCategory(id) {

    const c =
        categories.find(x => x.id === id);

    if (!c) return;


    activeId = id;

    renderNav();


    title.textContent =
        c.name;


    grid.classList.add("hidden");

    document
        .querySelector(".section-head")
        .classList.add("hidden");


    details.classList.remove("hidden");


    document
        .getElementById("detailIcon")
        .textContent = c.icon;


    document
        .getElementById("detailTag")
        .textContent = "COURSE CATEGORY";


    document
        .getElementById("detailName")
        .textContent = c.name;


    document
        .getElementById("detailDescription")
        .textContent = c.desc;


    document
        .getElementById("detailCourseCount")
        .textContent =
            `${c.courses.length} courses`;


    document
        .getElementById("courseList")
        .innerHTML =

        c.courses.map((x, i) => `

            <div class="course-item">

                <div class="course-number">
                    ${String(i + 1).padStart(2, "0")}
                </div>

                <div>

                    <h4>
                        ${x[0]}
                    </h4>

                    <p>
                        ${x[2]}
                    </p>

                </div>

                <span class="level">
                    ${x[1]}
                </span>

            </div>

        `).join("");


    document
        .getElementById("exampleTitle")
        .textContent =
            c.exampleTitle;


    document
        .getElementById("exampleText")
        .textContent =
            c.exampleText;


    document
        .getElementById("exampleTools")
        .innerHTML =

        c.tools.map(t => `

            <span class="tool">
                ${t}
            </span>

        `).join("");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ========================================
// BACK BUTTON
// ========================================

document
    .getElementById("backBtn")
    .onclick = function () {

        activeId = null;

        details.classList.add("hidden");

        grid.classList.remove("hidden");

        document
            .querySelector(".section-head")
            .classList.remove("hidden");

        title.textContent =
            "Popular Categories";

        renderNav();

        renderCards();

        // Mobile sidebar close
        closeSidebar();

    };


// ========================================
// SEARCH
// ========================================

search.addEventListener(
    "input",
    function () {

        const q =
            search.value
                .toLowerCase()
                .trim();


        if (!q) {

            renderCards();

            return;
        }


        const filtered =
            categories.filter(c => {

                const text =

                    c.name +
                    " " +
                    c.desc +
                    " " +
                    c.courses
                        .flat()
                        .join(" ");


                return text
                    .toLowerCase()
                    .includes(q);

            });


        renderCards(filtered);

    }
);


// ========================================
// CLOSE SIDEBAR WHEN CLICK OUTSIDE
// ========================================

document.addEventListener(
    "click",
    function (e) {

        if (!sidebar) return;


        // Sirf mobile par
        if (window.innerWidth > 768)
            return;


        const clickedInsideSidebar =
            sidebar.contains(e.target);

        const clickedMenu =
            mobileMenu &&
            mobileMenu.contains(e.target);


        if (
            !clickedInsideSidebar &&
            !clickedMenu
        ) {

            closeSidebar();

        }

    }
);


// ========================================
// WINDOW RESIZE
// ========================================

window.addEventListener(
    "resize",
    function () {

        // Desktop par sidebar ki
        // open class remove kar do

        if (window.innerWidth > 768) {

            closeSidebar();

        }

    }
);


// ========================================
// INITIAL LOAD
// ========================================

renderNav();

renderCards();