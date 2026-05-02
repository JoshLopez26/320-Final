document.addEventListener("DOMContentLoaded", () => {
    const game = JSON.parse(localStorage.getItem("selectedGame") || "null");
    const card = document.getElementById("game-details") as HTMLElement;

    card.innerHTML = `
    <h2>${game.title}</h2>
    <p>Developer: ${game.developer}</p>
    <p>Console Releases: ${game.console}</p>
    <p>Year of Release: ${game.year}</p>
    <p class="summary">${game.description}</p>
    `;

    if(game != null){
        const copyList = document.getElementById("copies");
        const availableCopies = [];
        for (let i = 0; i < game.price.length; i++){
            const gameCopy = "2"
            availableCopies.push(gameCopy)
            const newCopy = document.createElement("li");
            newCopy.textContent = gameCopy
            copyList?.appendChild(newCopy);
        }
    }
    

    const consoleFilters = document.getElementById("console-filters");
    consoleFilters?.addEventListener("change", () => {
        window.location.href = "../index.html";
    });

    const genreFilters = document.getElementById("genre-filters");
    genreFilters?.addEventListener("change", () => {
        window.location.href = "../index.html";
    });

    const searchButton = document.querySelector("form");
    searchButton?.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "../index.html";
    });
});