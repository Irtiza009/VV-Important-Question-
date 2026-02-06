const message = "I love you, my duckling! 🦆💖";
let index = 0;

function typeMessage() {
    if (index < message.length) {
        document.getElementById("love-message").innerHTML += message.charAt(index);
        index++;
        setTimeout(typeMessage, 80);
    }
}

// Buttons
function selectOption(option) {
    if (option === "yes") {
        flashColors(() => {
            document.getElementById("question").style.display = "none";
            displayCatHeart();
            startMusic();
            typeMessage();
            createHearts();
        });
    } else {
        document.getElementById("no-button").innerText = "You sure?";
        let yesBtn = document.getElementById("yes-button");
        let size = window.getComputedStyle(yesBtn).fontSize;
        yesBtn.style.fontSize = (parseFloat(size) * 1.5) + "px";
    }
}

// Rainbow Flash
function flashColors(callback) {
    let colors = ["red","orange","yellow","green","blue","indigo","violet"];
    let i = 0;
    let interval = setInterval(() => {
        document.body.style.backgroundColor = colors[i++ % colors.length];
    },200);

    setTimeout(()=>{
        clearInterval(interval);
        document.body.style.backgroundColor="#FADADD";
        callback();
    },2000);
}

// Initial Cat
function displayCat() {
    let img = new Image();
    img.src="cat.gif";
    document.getElementById("image-container").appendChild(img);
}

// Heart Cat
function displayCatHeart() {
    let box=document.getElementById("image-container");
    box.innerHTML="";
    let img=new Image();
    img.src="cat-heart.gif";
    box.appendChild(img);
    document.getElementById("options").style.display="none";
}

// Floating hearts generator
function createHearts() {
    const heartsContainer = document.querySelector(".hearts");
    setInterval(()=>{
        let heart=document.createElement("span");
        heart.innerHTML="💖";
        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(15+Math.random()*20)+"px";
        heartsContainer.appendChild(heart);
        setTimeout(()=>heart.remove(),6000);
    },300);
}

// Music
function startMusic() {
    document.getElementById("bg-music").play();
}

displayCat();
