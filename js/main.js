const meals = [
  {
    id: 1,
    name: "Classic Beef Burger",
    description: "Juicy grilled beef burger with melted cheddar cheese, fresh vegetables, and a soft toasted bun.",
    difficulty: "Easy",
    cuisine: "American",
    image: "./photo/imgi_2_photo-1568901346375-23c9450c58cd.png",
      
        rating: 4.8,
    reviews: 356,
    prepTime: "10 min",
    cookTime: "90 min",
    servings: "4 people",


    ingredients: [
      "500g ground beef",
      "4 burger buns",
      "4 cheddar cheese slices",
      "Lettuce",
      "Tomato",
      "Onion",
      "Pickles",
      "Burger sauce"
    ],

    instructions: [
      "Season the beef.",
      "Form burger patties.",
      "Grill for 4 minutes per side.",
      "Add cheese.",
      "Toast the buns.",
      "Assemble and serve."
    ],

    nutrition: {
      calories: 650,
      protein: "35g",
      carbs: "42g",
      fat: "38g"
    },

    chefTips: [
      "Let the meat rest before serving.",
      "Use freshly toasted buns."
    ]
  },

  {
    id: 2,
    name: "Teriyaki Chicken Bowl",
    description: "Tender grilled chicken served over steamed rice with fresh vegetables and homemade teriyaki sauce.",
    difficulty: "Medium",
    cuisine: "Japanese",
    image: "./photo/imgi_2_photo-1546069901-eacef0df6022.png",
    rating: 4.7,
    reviews: 556,
    prepTime: "20 min",
    cookTime: "90 min",
    servings: "3 people",

    ingredients: [
      "Chicken breast",
      "Rice",
      "Broccoli",
      "Carrots",
      "Teriyaki sauce"
    ],

    instructions: [
      "Cook the rice.",
      "Grill the chicken.",
      "Steam the vegetables.",
      "Mix everything with teriyaki sauce."
    ],

    nutrition: {
      calories: 520,
      protein: "40g",
      carbs: "48g",
      fat: "12g"
    },

    chefTips: [
      "Use fresh vegetables.",
      "Don't overcook the chicken."
    ]
  },

  {
    id: 3,
    name: "Margherita Pizza",
    description: "Classic Italian pizza topped with tomato sauce, fresh mozzarella, basil, and olive oil.",
    difficulty: "Medium",
    cuisine: "Italian",
    image: "./photo/imgi_2_photo-1574071318508-1cdbab80d002.png",
         rating: 3.8,
    reviews: 306,
    prepTime: "15 min",
    cookTime: "70 min",
    servings: "2 people",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Mozzarella",
      "Fresh basil",
      "Olive oil"
    ],

    instructions: [
      "Roll out the dough.",
      "Spread tomato sauce.",
      "Add mozzarella.",
      "Bake for 12 minutes.",
      "Top with basil."
    ],

    nutrition: {
      calories: 720,
      protein: "26g",
      carbs: "82g",
      fat: "28g"
    },

    chefTips: [
      "Use fresh mozzarella.",
      "Bake on a hot pizza stone if possible."
    ]
  },

  {
    id: 4,
    name: "Caesar Salad",
    description: "Fresh romaine lettuce with grilled chicken, parmesan cheese, crunchy croutons, and creamy Caesar dressing.",
    difficulty: "Easy",
    cuisine: "Italian",
    image: "./photo/imgi_2_photo-1546793665-c74683f339c1.png",
         rating: 3.8,
    reviews: 702,
    prepTime: "17 min",
    cookTime: "15 min",
    servings: "1 people",
    ingredients: [
      "Romaine lettuce",
      "Grilled chicken",
      "Parmesan",
      "Croutons",
      "Caesar dressing"
    ],

    instructions: [
      "Wash the lettuce.",
      "Grill the chicken.",
      "Mix all ingredients.",
      "Add dressing before serving."
    ],

    nutrition: {
      calories: 430,
      protein: "32g",
      carbs: "18g",
      fat: "22g"
    },

    chefTips: [
      "Serve immediately.",
      "Use homemade dressing for better flavor."
    ]
  },

  {
    id: 5,
    name: "Spaghetti Bolognese",
    description: "Traditional Italian spaghetti served with a rich beef and tomato sauce topped with parmesan cheese.",
    difficulty: "Medium",
    cuisine: "Italian",
    image: "./photo/imgi_2_photo-1585032226651-759b368d7246.png",
         rating: 3.8,
    reviews: 300,
    prepTime: "10 min",
    cookTime: "90 min",
    servings: "2 people",
    ingredients: [
      "Spaghetti",
      "Ground beef",
      "Tomato sauce",
      "Onion",
      "Garlic",
      "Parmesan"
    ],

    instructions: [
      "Cook spaghetti.",
      "Prepare the meat sauce.",
      "Mix together.",
      "Top with parmesan."
    ],

    nutrition: {
      calories: 610,
      protein: "33g",
      carbs: "67g",
      fat: "20g"
    },

    chefTips: [
      "Simmer the sauce slowly.",
      "Serve with fresh parmesan."
    ]
  },

  {
    id: 6,
    name: "Grilled Salmon",
    description: "Perfectly grilled salmon served with roasted asparagus and fresh lemon for a healthy meal.",
    difficulty: "Hard",
    cuisine: "Seafood",
    image: "./photo/imgi_2_photo-1467003909585-2f8a72700288.png",
         rating: 5,
    reviews: 600,
    prepTime: "10 min",
    cookTime: "90 min",
    servings: "3 people",
    ingredients: [
      "Salmon fillet",
      "Lemon",
      "Garlic",
      "Olive oil",
      "Asparagus"
    ],

    instructions: [
      "Season the salmon.",
      "Grill for 5 minutes each side.",
      "Cook asparagus.",
      "Serve with lemon."
    ],

    nutrition: {
      calories: 470,
      protein: "38g",
      carbs: "9g",
      fat: "28g"
    },

    chefTips: [
      "Do not overcook the salmon.",
      "Use fresh lemon juice."
    ]
  },

  {
    id: 7,
    name: "Chocolate Pancakes",
    description: "Fluffy chocolate pancakes topped with chocolate chips and maple syrup, perfect for breakfast or dessert.",
    difficulty: "Easy",
    cuisine: "Dessert",
    image: "./photo/Screenshot (154).png",
          rating: 4.5,
    reviews: 206,
    prepTime: "10 min",
    cookTime: "60 min",
    servings: "4 people",
    ingredients: [
      "Flour",
      "Milk",
      "Eggs",
      "Cocoa powder",
      "Chocolate chips",
      "Maple syrup"
    ],

    instructions: [
      "Mix the ingredients.",
      "Pour batter into a hot pan.",
      "Cook both sides.",
      "Serve with syrup."
    ],

    nutrition: {
      calories: 540,
      protein: "12g",
      carbs: "68g",
      fat: "24g"
    },

    chefTips: [
      "Do not overmix the batter.",
      "Serve while warm."
    ]
  }
];
console.log(meals)

var mealImage = document.getElementById("mealImage");
var mealTitle = document.getElementById("mealTitle");
var mealDescription = document.getElementById("mealDescription");
var difficulty = document.getElementById("difficulty");
var cuisine = document.getElementById("cuisine");
var ingredients = document.getElementById("ingredients");
var instructions = document.getElementById("instructions");
var nutrition = document.getElementById("nutrition");
var chefTips = document.getElementById("chefTips");
  var ingredientsList = document.getElementById("ingredientsList");
 var instructionsList = document.getElementById("instructionsList");
 var tipsList = document.getElementById("tipsList");
var prepTime =document.getElementById("prepTime");
var cookTime =document.getElementById("cookTime");
var servings =document.getElementById("servings");
var rating =document.getElementById("rating");
var reviews =document.getElementById("reviews");

if (localStorage.getItem("meal") == null) {
    localStorage.setItem("meal", JSON.stringify(meals));
    display()
}
let allMeals = JSON.parse(localStorage.getItem("meal"));

function display(meal){
 mealTitle.innerHTML = meal.name;
 mealDescription.innerHTML=meal.description;
 mealImage.src = meal.image;
 servings.innerHTML=meal.servings;
 prepTime.innerHTML=meal.prepTime;
 cookTime.innerHTML=meal.cookTime;
 reviews.innerHTML=meal.reviews;
 rating.innerHTML=meal.rating;
 difficulty.innerHTML = meal.difficulty;
 cuisine.innerHTML = meal.cuisine;
nutrition.innerHTML = `
<div class="row g-3">

    <div class="col-6">
        <div class="nutrition-box">
            <div class="icon-box">
                <i class="fa-solid fa-fire"></i>
            </div>

            <div>
                <small>Calories</small>
                <h5>${meal.nutrition.calories}</h5>
            </div>
        </div>
    </div>

    <div class="col-6">
        <div class="nutrition-box">
            <div class="icon-box">
                <i class="fa-solid fa-dumbbell"></i>
            </div>

            <div>
                <small>Protein</small>
                <h5>${meal.nutrition.protein}</h5>
            </div>
        </div>
    </div>

    <div class="col-6">
        <div class="nutrition-box">
            <div class="icon-box">
                <i class="fa-solid fa-wheat-awn"></i>
            </div>

            <div>
                <small>Carbs</small>
                <h5>${meal.nutrition.carbs}</h5>
            </div>
        </div>
    </div>

    <div class="col-6">
        <div class="nutrition-box">
            <div class="icon-box">
                <i class="fa-solid fa-droplet"></i>
            </div>

            <div>
                <small>Fat</small>
                <h5>${meal.nutrition.fat}</h5>
            </div>
        </div>
    </div>

</div>
`;

   let cartona = "";
 for(var i=0; i<meal.ingredients.length;i++){
   cartona += `
    <li class="ingredient-item">
      <span class="ingredient-number">${i + 1}</span>
    ${meal.ingredients[i]}</li>
    `
  }
  ingredientsList.innerHTML = cartona;

   let carton = "";
 for(var i=0; i<meal.instructions.length;i++){
   carton += `
   <li class="instructions-item">
      <span class="instructions-number">${i + 1}</span>
    ${meal.instructions[i]}</li>
    `
  }
  instructionsList.innerHTML = carton;
   let carto = "";
 for(var i=0; i<meal.chefTips.length;i++){
   carto += `
   <li class="chefTips-item">
   <div class="box-tips">
      <span class="chefTips-number"><i class="fa-solid fa-check" style="color: rgb(255, 255, 255);"></i></span>
        ${meal.chefTips[i]}</li>
        </div>
    `
  
  }
  tipsList.innerHTML = carto;


}


let random = Math.floor(Math.random() * allMeals.length);
 display(allMeals[random]);


function randomMeal() {
    let random = Math.floor(Math.random() * allMeals.length);
    display(allMeals[random]);
}