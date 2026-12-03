
const ingredientsBox = document.getElementById("ingredients");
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


        });

    });

});
