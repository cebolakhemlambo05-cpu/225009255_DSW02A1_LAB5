

const carsArray = [
    {
        name: "Beetle",
        type: "Classic Hatchback",
        make: "VW",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBEJmcaeNHMWYF_5HNnw2fW2jrmcfnBXAquQ&s"
    },
    {
        name: "3 Series",
        type: "Luxury Sedan",
        make: "BMW",
        image: "https://www.group1cars.co.za/wp-content/uploads/sold-3-series-22GOUCPU75664.jpg"
    },
    {
        name: "300SL",
        type: "Sports Coupe",
        make: "Benz",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKTpX7yr1A9-LJeOeLiJQIMfzru1ef_T6Rhw&s"
    },
    {
        name: "Quattro",
        type: "Coupe",
        make: "Audi",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReM7iYHC0FYVBZIB4zyAaTSfQXiKrmZm6hbQ&s"
    },
    {
        name: "Mustang",
        type: "Muscle Car",
        make: "Ford",
        image: "https://hips.hearstapps.com/pop.h-cdn.co/assets/cm/15/05/54cae423e713b_-_american-muscle-facts-06-0312-xln.jpg?crop=1xw:0.991304347826087xh;center,top"
    },
    {
        name: "Corolla",
        type: "Sedan",
        make: "Toyota",
        image: "https://toyotaconnect.co.za/wp-content/uploads/2021/09/TOP-OF-THE-CREST-ARTICLE-5.jpg"
    },
  
    {
        name: "Miura",
        type: "Supercar",
        make: "Lamborghini",
        image: "https://cdn.sanity.io/images/vxy259ii/production/9d884550aa4ba7405f01cb9cf00d3424f5c9571a-2560x1750.jpg?auto=format&crop=entropy&fit=crop&h=810&q=80&w=1440"
    },
    {
        name: "DB5",
        type: "Grand Tourer",
        make: "Aston Martin",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3JuxyFVwlOGn7YD8lZCb4nxvfOgsSfUlcrA&s"
    }
];

let currentCar = null;
let correctCount = 0;
let totalCount = 0;

document.addEventListener("DOMContentLoaded", function() {
    console.log("Page loaded, initializing game...");
    

    const makeList = document.getElementById("make-list");
    const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];
    
    for (let i = 0; i < makes.length; i++) {
        const option = document.createElement("option");
        option.value = makes[i];
        option.textContent = makes[i];
        makeList.appendChild(option);
    }

    loadRandomCar();
    

    document.getElementById("car-img").classList.remove("hidden");
    
  
    const guessBtn = document.getElementById("guess-btn");
    guessBtn.classList.remove("disabled");
    guessBtn.disabled = false;
    
   
    guessBtn.addEventListener("click", handleGuess);
    
    console.log("Game initialized!");
});

function loadRandomCar() {
    const randomIndex = Math.floor(Math.random() * carsArray.length);
    currentCar = carsArray[randomIndex];
    
    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;
    document.getElementById("car-img").src = currentCar.image;
    
    console.log("Loaded car:", currentCar.name);
}

function handleGuess() {
    console.log("Guess button clicked!");
    
    const guessBtn = document.getElementById("guess-btn");
    guessBtn.disabled = true;
    guessBtn.classList.add("disabled");
    
    const selectedMake = document.getElementById("make-list").value;
    console.log("Selected make:", selectedMake);
    console.log("Current car make:", currentCar.make);
    
    if (selectedMake === currentCar.make) {
        correctCount++;
        document.getElementById("correct").textContent = correctCount;
        console.log("Correct! Total correct:", correctCount);
    } else {
        console.log("Wrong guess!");
    }
    
    totalCount++;
    document.getElementById("total").textContent = totalCount;
    console.log("Total guesses:", totalCount);
    
    loadRandomCar();
    
    guessBtn.disabled = false;
    guessBtn.classList.remove("disabled");
}