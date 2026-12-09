const ingredientsBox = document.getElementById("ingredients");
const sandwichBox = document.getElementById("sandwich");
const stack = document.getElementById("stack");
const drinksBox = document.getElementById("drinks");
const sidesBox = document.getElementById("sides");
const buttons = document.querySelectorAll(".category-btn");
let draggedPlus = null;

const ingredients = {
    Bread: ["Baguette", "Pain blanc", "Pain complet"],
    Meats: ["Beef", "Chicken", "Turkey"],
    Vegetables: ["Lettuce", "Tomato", "Onion", "Pickles", , "Bell Pepper"],
    cheeses: ["Cheddar", "Mozzarella", "Swiss Cheese", "American Cheese"],
    Sauces: ["Mayonnaise", "Ketchup", "Mustard", "BBQ Sauce"],
    Drinks: ["Coca", "Jus d'orange", "Eau"],
};

const breadColors = {
    "baguette": "#e0a954",
    "pain-blanc": "#f3deb0",
    "pain-complet": "#b98a52"
};

// garde le nombre de chaque ingrédient, même si on change de catégorie
const counts = {};
let currentBread = null;   // un seul pain à la fois

function makeSlug(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

function createShape(slug) {
    const shape = document.createElement("div");
    shape.classList.add("ingredient-shape", slug);
    return shape;
}

function createBun(type, slug) {
    const bun = document.createElement("div");
    bun.classList.add("bun", type);
    bun.dataset.slug = slug;
    bun.style.background = breadColors[slug];
    return bun;
}

/* ----- pain : les deux parties apparaissent ensemble ----- */
function setBread(slug) {
    // si un autre pain était choisi, on le remplace
    if (currentBread) removeBread();

    currentBread = slug;
    counts[slug] = 1;
    stack.prepend(createBun("bun-bottom", slug));   // partie du bas = tout en bas
    stack.appendChild(createBun("bun-top", slug));  // partie du haut = tout en haut
}

function removeBread() {
    stack.querySelectorAll(".bun").forEach(function (b) { b.remove(); });
    counts[currentBread] = 0;
    currentBread = null;
}

function addToSandwich(slug, category) {
    const piece = createShape(slug);
    piece.dataset.slug = slug;

    if (category === "Drinks") {
        drinksBox.appendChild(piece);
    } else {
        // on insère juste avant la partie haute du pain => entre les deux pains
        const topBun = stack.querySelector(".bun-top");
        stack.insertBefore(piece, topBun);   // si pas de pain : ajouté à la fin
    }
}

function removeFromSandwich(slug) {
    const pieces = sandwichBox.querySelectorAll(`[data-slug="${slug}"]`);
    if (pieces.length > 0) {
        pieces[pieces.length - 1].remove();
    }
}

function showCategory(category) {
    const list = ingredients[category];

    ingredientsBox.innerHTML = `<h4>${category}</h4>`; //innerHTML vide l'ancienne liste et affiche le titre de la nouvelle catégorie

    list.forEach(function (name) {
        const slug = makeSlug(name);
        if (counts[slug] === undefined) counts[slug] = 0;

        const ingredient = document.createElement("div");
        ingredient.classList.add("ingredient");
        ingredient.addEventListener("dragstart", function (e) {
    draggedPlus = plus;
    const shape = ingredient.querySelector(".ingredient-shape");
    e.dataTransfer.setDragImage(shape, 32, 25); // l'image qui suit la souris
});

        const label = document.createElement("p");
        label.textContent = name;

        const controls = document.createElement("div");
        controls.classList.add("controls");

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.classList.add("qty-btn");

        const count = document.createElement("span");
        count.classList.add("qty");
        count.textContent = counts[slug];

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.classList.add("qty-btn");

        plus.addEventListener("click", function () {
            if (category === "Bread") {
                if (counts[slug] >= 1) return;   // un seul pain de chaque
                setBread(slug);
                showCategory(category);          // met à jour les compteurs
                return;
            }
            counts[slug]++;
            count.textContent = counts[slug];
            addToSandwich(slug, category);
        });

        minus.addEventListener("click", function () {
            if (category === "Bread") {
                if (counts[slug] > 0) {
                    removeBread();
                    showCategory(category);
                }
                return;
            }
            if (counts[slug] > 0) {
                counts[slug]--;
                count.textContent = counts[slug];
                removeFromSandwich(slug);
            }
        });

        controls.appendChild(minus);
        controls.appendChild(count);
        controls.appendChild(plus);

        ingredient.appendChild(createShape(slug));
        ingredient.appendChild(label);
        ingredient.appendChild(controls);

        ingredientsBox.appendChild(ingredient);

    });
}

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        showCategory(btn.dataset.category);
    });
});

document.getElementById("restart-btn").addEventListener("click", function () {
    stack.innerHTML = "";
    drinksBox.innerHTML = "";
    sidesBox.innerHTML = "";

    for (const slug in counts) counts[slug] = 0;
    currentBread = null;

    ingredientsBox.innerHTML = "<h4>pick a category</h4>";
});

document.getElementById("finish-btn").addEventListener("click", function () {
    const stack = document.getElementById("stack");
    const drinks = document.getElementById("drinks");
    const sides = document.getElementById("sides");

    const popup = document.getElementById("finish-popup");
    const title = popup.querySelector("h1");
    const message = popup.querySelectorAll("p");

    const hasIngredients =
        stack.children.length > 0 ||
        drinks.children.length > 0 ||
        sides.children.length > 0;

    if (hasIngredients) {
        title.textContent = "🎉 Congratulations!";
        message[0].textContent = "Your sandwich is ready!";
        message[1].textContent = "You created your own delicious masterpiece. 🥪";
    } else {
        title.textContent = "Oops! 😅";
        message[0].textContent = "You haven't created your sandwich yet!";
        message[1].textContent = "Choose your favorite ingredients and build your sandwich! 💗";
    }

    popup.style.display = "flex";
});

document.getElementById("start-btn").addEventListener("click", function () {
    document.getElementById("welcome-popup").style.display = "none";
});

document.getElementById("close-popup").addEventListener("click", function () {
    document.getElementById("finish-popup").style.display = "none";
});

sandwichBox.addEventListener("dragover", function (e) {
    e.preventDefault(); // allows dropping
});

sandwichBox.addEventListener("drop", function (e) {
    e.preventDefault();
    if (draggedPlus) draggedPlus.click();
    draggedPlus = null;
});