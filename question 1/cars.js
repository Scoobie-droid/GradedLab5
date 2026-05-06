

document.addEventListener("DOMContentLoaded" , function(){
    let cars = [
    {
        carName: "beetle",
        Type: "VW",
        Image: "images/beetle.jpg",
    },
    {
        carName: "Dixi",
        Type: "BMW",
        Image: "images/dixi.jpg"
    },
    {
        carName: "patent-motorwagen",
        Type: "Benz",
        Image: "images/patent-motorwagen.jpg"
    },
    {
        carName: "horch",
        Type: "Audi",
        Image: "images/horch.jpg"
    },
    {
        carName: "Mustang",
        Type: "Ford",
        Image: "images/mustang.jpg"
    },
    {
        carName: "Corona",
        Type: "Toyota",
        Image: "images/corona.jpg"
    },
    {
        carName: "cybertruck",
        Type: "Tesla",
        Image: "images/cybertruck.jpg"
    }

];


let makeNames = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota", "Tesla"];

let optionContainer = document.getElementById("make-list");


for(let i = 0; i < makeNames.length; i++){
    let options = document.createElement("option");
    options.textContent = makeNames[i];
    options.value = makeNames[i];
    optionContainer.appendChild(options);
}

// Function to select a random car
function randomImages(){
    let randomCars = Math.floor(Math.random() * cars.length);
    return cars[randomCars];
}

//randomly select a car
let car = randomImages();

// Display name and type 
document.getElementById("car-name").textContent = car.carName;
document.getElementById("car-type").textContent = car.Type; 

// Remove hidden class and display 
let carImages = document.getElementById("car-img");
carImages.classList.remove("hidden");
carImages.src = car.Image; 


let guessBtn = document.getElementById("guess-btn");
guessBtn.classList.remove("disabled");

 
let CorrectGuess = 0;
let NumberOfGuess = 0;

guessBtn.addEventListener("click", function(){
    guessBtn.classList.add("disabled");
    
    NumberOfGuess++;

    let userGuess = optionContainer.value;

    if(userGuess === car.Type){
        CorrectGuess++;
    }

    document.getElementById("correct").textContent = CorrectGuess;
    document.getElementById("total").textContent = NumberOfGuess;

    car = randomImages();
      
    document.getElementById("car-name").textContent = car.carName;
    document.getElementById("car-type").textContent = car.Type;
    carImages.src = car.Image;


    guessBtn.classList.remove("disabled");
});
})