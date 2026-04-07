const form = document.getElementById("foodForm");
const foodNameInput = document.getElementById("foodName");
const caloriesInput = document.getElementById("calories");
const foodList = document.getElementById("foodList");
const totalCaloriesDisplay = document.getElementById("totalCalories");
const resetBtn = document.getElementById("resetBtn");

let foods = JSON.parse(localStorage.getItem("foods")) || [];
