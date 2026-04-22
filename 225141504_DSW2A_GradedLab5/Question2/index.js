document.getElementById("blend").addEventListener("click", blendfunction);
function blendfunction(){
    outputDiv.innerHTML = "";
    let outputDiv = document.querySelector("#output");

    let surname = document.querySelector("#surname").value;
    let font = document.querySelector("#font").value;
    let position = document.querySelector("input[name='pos']:checked").value;
    let colorchoice= document.querySelector("#color").value;
    //let fontsize = document.queryselector("#fontsize").value;
    let letterspacing = document.querySelector("#letterspacing").value;
    let boxsize = document.querySelector("#boxsize").value;

    let letters = surname.split("");

    letters.forEach((character, index) => {
        const spanElement = document.createElement("span");
        spanElement.textContent = character; 
        outputDiv.appendChild(spanElement);

        spanElement.style.fontFamily = font;
        spanElement.style.color = colorchoice;
        spanElement.style.letterSpacing = letterspacing + "px";
        spanElement.style.position = "absolute";

        if (position == "seq"){
            let x = 15 * (index + 1)
            let y = 15 * (index + 1)
        } else if(position == "rev"){
            let x = 15 * (letters.length - index)
            let y = 15 * (letters.length - index)
        }
        else if (position == "rand"){
            let x = Math.floor(Math.random() * 300)
            let y = Math.floor(Math.random() * 100)
        }
        spanElement.style.left = x + "px";
        spanElement.style.top = y + "px";

        outputDiv.style.width = boxsize + "px"
    outputDiv.style.height = boxsize + "px"
    });
}


