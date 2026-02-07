// Grocery items database
const groceryData = [
    "Milk",
    "Bread",
    "Butter",
    "Rice",
    "Wheat Flour",
    "Sugar",
    "Salt",
    "Eggs",
    "Apples",
    "Bananas",
    "Tomatoes",
    "Potatoes"
];

// Show 2–3 suggestions while typing
function showSuggestions() {
    let inputValue = document.getElementById("itemInput").value.toLowerCase();
    let suggestionBox = document.getElementById("suggestions");

    suggestionBox.innerHTML = "";

    if (inputValue === "") return;

    let filteredItems = groceryData
        .filter(item => item.toLowerCase().includes(inputValue))
        .slice(0, 3);

    filteredItems.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        li.onclick = function () {
            addSelectedItem(item);
        };
        suggestionBox.appendChild(li);
    });
}

// Add item from suggestion click
function addSelectedItem(item) {
    let li = document.createElement("li");
    li.textContent = item;
    document.getElementById("groceryList").appendChild(li);

    document.getElementById("itemInput").value = "";
    document.getElementById("suggestions").innerHTML = "";
}

// Add item manually using button
function addItem() {
    let input = document.getElementById("itemInput");
    let itemText = input.value.trim();

    if (itemText === "") {
        alert("Please enter a grocery item!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = itemText;
    document.getElementById("groceryList").appendChild(li);

    input.value = "";
    document.getElementById("suggestions").innerHTML = "";
}

// Reminder alert
function showReminder() {
    alert("Don't forget to buy all items on your grocery list!");
}
