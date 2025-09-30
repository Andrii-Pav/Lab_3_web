let originalOrder = [];

function renderCars(filterText = "", sortByPower = false) {
    const list = document.querySelector(".cars__list");
    if (!list) return;

    if (originalOrder.length === 0) {
        originalOrder = Array.from(list.querySelectorAll(".car-card"));
    }

    const cars = Array.from(list.querySelectorAll(".car-card"));

    const q = (filterText || "").toLowerCase();
    cars.forEach((card) => {
        const titleEl = card.querySelector(".car-card__title");
        const title = (titleEl?.textContent || "").toLowerCase();
        card.style.display = title.includes(q) ? "" : "none";
    });

    if (sortByPower) {
        const visible = cars.filter((card) => card.style.display !== "none");
        visible.sort((a, b) => {
            const aEl = a.querySelector(".car-card__power");
            const bEl = b.querySelector(".car-card__power");
            const powerA = Number(aEl?.dataset.power || 0);
            const powerB = Number(bEl?.dataset.power || 0);
            return powerB - powerA;
        });
        visible.forEach((card) => list.appendChild(card));
    } else {
        originalOrder.forEach((card) => list.appendChild(card));
    }
}

function countTotalPower() {
    const powerEls = document.querySelectorAll(".car-card__power");
    let total = 0;
    powerEls.forEach((el) => {
        const card = el.closest(".car-card");
        if (card && card.style.display !== "none") {
            total += Number(el.dataset.power || 0);
        }
    });
    const out = document.querySelector(".controls__total-value");
    if (out) out.textContent = `${total} hp`;
}

function handleCarsControls() {
    const searchForm = document.querySelector(".search-form");
    const searchInput = searchForm?.querySelector(".search-form__input");
    const sortCheckbox = document.getElementById("sortByPower");
    const countButton = document.querySelector(".controls__button");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            renderCars(searchInput.value, !!sortCheckbox?.checked);
        });
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            renderCars(searchInput?.value || "", !!sortCheckbox?.checked);
        });

        searchForm.addEventListener("reset", () => {
            setTimeout(() => renderCars("", !!sortCheckbox?.checked), 0);
        });
    }

    if (sortCheckbox) {
        sortCheckbox.addEventListener("change", () => {
            renderCars(searchInput?.value || "", !!sortCheckbox.checked);
        });
    }

    if (countButton) {
        countButton.addEventListener("click", countTotalPower);
    }

    renderCars("", !!sortCheckbox?.checked);
}

document.addEventListener("DOMContentLoaded", handleCarsControls);
