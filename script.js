const form = document.getElementById("foodForm");
const foodNameInput = document.getElementById("foodName");
const caloriesInput = document.getElementById("calories");
const foodList = document.getElementById("foodList");
const totalCaloriesDisplay = document.getElementById("totalCalories");
const resetBtn = document.getElementById("resetBtn");

let foods = JSON.parse(localStorage.getItem("foods")) || [];

function renderFoods(){
    foodList.innerHTML = "";

    let total = 0;
    foods.forEach((food, index) =>{
        total += food.calories;

        const li = document.createElement("li");
        li.className = "flex justify-between bg-gray-200 p-2 rounded";

        li.innerHTML = `<span>${food.name} - ${food.calories} cal</span>
                        <button data-index="${index}" class="deleteBtn text-red-500">x</button>`;
        foodList.appendChild(li);

    });
    totalCaloriesDisplay.textContent = total;
    localStorage.setItem("foods", JSON.stringify(foods));
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = foodNameInput.value.trim();
    const calories = parseInt(caloriesInput.value);

    if (!name || isNaN(calories)) return;

    foods.push({name, calories});

    foodNameInput.value = "";
    caloriesInput.value = "";

    renderFoods();

});

foodList.addEventListener("click", function (e){
    if(e.target.classList.contains("deleteBtn")){
        const index = e.target.getAttribute("data-index");
        foods.splice(index, 1);
        renderFoods();
    }
});

resetBtn.addEventListener("click", function (){
    foods = [];
    renderFoods();
});

renderFoods();