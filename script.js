const ingredientsBox = document.getElementById("ingredients");
const sandwichBox = document.getElementById("sandwich");
const stack = document.getElementById("stack");
const drinksBox = document.getElementById("drinks");
const sidesBox = document.getElementById("sides");
const buttons = document.querySelectorAll(".category-btn");

const ingredients = {
    Bread: ["Baguette", "Pain blanc", "Pain complet"],
    Meats: ["Beef", "Chicken", "Turkey"],
    Vegetables: ["Lettuce", "Tomato", "Onion", "Pickles", "Cucumber", "Bell Pepper"],
    cheeses: ["Cheddar", "Mozzarella", "Swiss Cheese", "American Cheese"],
    Sauces: ["Mayonnaise", "Ketchup", "Mustard", "BBQ Sauce"],
    Drinks: ["Coca", "Jus d'orange", "Eau"],
    Sides: ["French Fries", "Onion Rings", "Chicken Nuggets"]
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

/* ----- autres ingrédients ----- */
function addToSandwich(slug, category) {
    const piece = createShape(slug);
    piece.dataset.slug = slug;

    if (category === "Drinks") {
        drinksBox.appendChild(piece);
    } else if (category === "Sides") {
        sidesBox.appendChild(piece);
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

/* ----- affichage d'une catégorie ----- */
function showCategory(category) {
    const list = ingredients[category];

    ingredientsBox.innerHTML = `<h4>${category}</h4>`;

    list.forEach(function (name) {
        const slug = makeSlug(name);
        if (counts[slug] === undefined) counts[slug] = 0;

        const ingredient = document.createElement("div");
        ingredient.classList.add("ingredient");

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

/* ----- boutons d'action ----- */
document.getElementById("restart-btn").addEventListener("click", function () {
    stack.innerHTML = "";
    drinksBox.innerHTML = "";
    sidesBox.innerHTML = "";

    for (const slug in counts) counts[slug] = 0;
    currentBread = null;

    ingredientsBox.innerHTML = "<h4>pick a category</h4>";
});

document.getElementById("play-btn").addEventListener("click", function () {
    // TODO : lancer le jeu ici
    alert("Le jeu arrive bientôt !");
});

document.getElementById("finish-btn").addEventListener("click", function () {
    alert("Bon appétit ! 🥪");
});