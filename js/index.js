const cityName = document.getElementById("city_name");
const population = document.getElementById("population");
const languagesLi = document.getElementById("languages")
const isCapital = document.getElementById("is_capital");
const area = document.getElementById("area");
const refreshBtn = document.getElementById("refresh_btn");


let currentIndex = 0;

const getCityData = () => {
    languagesLi.innerHTML = "";

    fetch("https://rmnsk87.github.io/test-api/cities.json")
        .then((res) => res.json())
        .then((dataArray) => {
            // 1. Get the city at the current index
            const data = dataArray[currentIndex];

            cityName.textContent = data.name;
            population.textContent = "Population: " + data.population.toLocaleString();
            area.textContent = "Area: " + data.area.km2 + " km²";
            isCapital.textContent = data.isCapital ? "Yes" : "No";

            data.languages.forEach((lang) => {
                const li = document.createElement("li");
                li.textContent = lang;
                languagesLi.appendChild(li);
            });

            // 3. Logic for the "Next" step
            currentIndex++; // Increase index by 1

            // If we reach the end of the list, go back to the first city (0)
            if (currentIndex >= dataArray.length) {
                currentIndex = 0;
            }
        })
        .catch((err) => console.error("Error:", err));
};

// Start the app
getCityData();
refreshBtn.addEventListener("click", getCityData);