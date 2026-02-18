const colors = [
 { name: "Deep Sea", hex: "#005f73" },
 { name: "Ocean Mint", hex: "#0a9396" },
 { name: "Sunny Sand", hex: "#ee9b00" },
 { name: "Fire Brick", hex: "#ae2012" },
 { name: "Midnight", hex: "#001219" }
];

function createCards(){
    const grid = document.getElementById("grid");

    colors.forEach(function(color){
    const card = document.createElement("div");
    card.className = "card";
    card.style.background = color.hex;
    card.textContent = color.name;

    card.addEventListener("click", function(){
    document.body.style.background = color.hex;
});
    grid.appendChild(card);
});
};

createCards();
