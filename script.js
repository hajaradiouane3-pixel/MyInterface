
const ingredientsBox = document.getElementById("ingredients");
const sandwich = document.getElementById("sandwich-items");

const buttons = document.querySelectorAll(".category-btn");

const ingredients = {
    Bread: ["Baguette", "Pain blanc", "Pain complet"],
    Meats: ["Beef", "Chicken", "Turkey", "Jambon"],
    Vegetables: ["Lettuce", "Tomato", "Onion", "Pickles", "Cucumber", "Bell Pepper"],
    cheeses: ["Cheddar", "Mozzarella", "Swiss Cheese", "American Cheese"],
    Sauces: ["Mayonnaise", "Ketchup", "Mustard", "BBQ Sauce"],
    Drinks: ["Coca", "Jus d'orange", "Eau"],
    Sides: ["French Fries", "Onion Rings", "Chicken Nuggets", "Coleslaw"]
};

// Afficher les ingrédients d'une catégorie

buttons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        const category = btn.dataset.category;
        const list = ingredients[category];

        ingredientsBox.innerHTML = `<h4>${category}</h4>`;

        list.forEach(function(name) {

            const ingredient = document.createElement("div");
            ingredient.classList.add("ingredient");

            const shape = document.createElement("div");
            shape.classList.add("ingredient-shape");

            const slug = name.toLowerCase().replaceAll(" ", "-");

            shape.classList.add(slug);

            const label = document.createElement("p");
            label.textContent = name;

            ingredient.appendChild(shape);
            ingredient.appendChild(label);

            ingredientsBox.appendChild(ingredient);


            // AJOUTER L'INGRÉDIENT SUR LE PLAT

            ingredient.addEventListener("click", function() {

                const piece = document.createElement("div");

                piece.classList.add("sandwich-piece");
                piece.classList.add(slug);

                // Nombre d'ingrédients déjà ajoutés

                const layer = sandwich.children.length;

                // Position verticale de chaque couche

                piece.style.bottom = (10 + layer * 8) + "px";

                // Chaque nouvel ingrédient apparaît au-dessus

                piece.style.zIndex = layer + 1;

                // Rotation légère pour un aspect naturel

                const angle = (layer % 3 - 1) * 4;

                piece.style.transform =
                    `translateX(-50%) rotate(${angle}deg)`;

                sandwich.appendChild(piece);

            });

        });

    });

});
