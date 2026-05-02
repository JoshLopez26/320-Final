function normalize(str: string){
    return str.toLowerCase().replace(/-/g, " ").trim();
}

// Read data.JSON and make a list of cards for games within selected filters
async function loadGames() {
    const response = await fetch('src/data.json');
    const data = await response.json();

    const container = document.querySelector(".games") as HTMLElement;
    container.innerHTML = "";

    // Filter through by genre and tally up amount of games
    // Create a card for matching genre
    let count = 0;
    const searchInput = document.getElementById("game-search") as HTMLInputElement;
    const searchQuery = normalize(searchInput.value);

    const consoleFilters = document.getElementById("console-filters") as HTMLSelectElement;
    const selectedConsole = normalize(consoleFilters.value);

    const genreFilters = document.getElementById("genre-filters") as HTMLSelectElement;
    const selectedGenre = normalize(genreFilters.value);
    data.games.forEach(( game : any ) => {
        const gameConsoles = Array.isArray(game.console)
            ? game.console.map(normalize)
            : [normalize(game.console)];
        const gameGenre = normalize(game.genre);
        const gameTitle = normalize(game.title);



        const matchingConsole = (gameConsoles.includes(selectedConsole) || selectedConsole === "all");
        
        const matchingGenre = (gameGenre === selectedGenre || selectedGenre === "all");
        const matchingTitle = searchQuery === "" || gameTitle.includes(searchQuery);

        if(matchingConsole && matchingGenre && matchingTitle)
        {
            createCard(game, container);
            count += 1;
        }
    });

    // Update game counter
    const countElement = document.querySelector("#result-count") as HTMLElement;
    countElement.textContent = `Results: ${count}`;
}

// Create a card for given game and initialize details button
async function createCard(game : any, container : HTMLElement){
    const card = document.createElement("article");
    card.className = "game";

    const price = 
        (game.price.length > 1) ? 
        `${Math.min(...game.price).toFixed(2)} - $${Math.max(...game.price).toFixed(2)}` :
        game.price;
    // game card
    card.innerHTML = `
    <img class="cover-art" src="src/images/ImagePlaceholder.png" alt="${game.title} Cover Art">
    <div>
        <h2>${game.title}</h2>
        <p>${game.console} - ${game.genre}</p>
        <p>$${price}</p>
        <button class="view-button">View Game</button>
    </div>
    `;
    
    // Set up event listener for details button
    const button = card.querySelector(".view-button");
    button?.addEventListener("click", (e) => {
        localStorage.setItem("selectedGame", JSON.stringify(game));
        window.location.href = "src/game.html";
    });
    container.appendChild(card);
}

document.addEventListener("DOMContentLoaded", () => {
    loadGames();
    
    const consoleFilters = document.getElementById("console-filters");
    consoleFilters?.addEventListener("change", () => {
        loadGames();
    });

    const genreFilters = document.getElementById("genre-filters");
    genreFilters?.addEventListener("change", () => {
        loadGames();
    });

    const searchButton = document.querySelector("form");
    searchButton?.addEventListener("submit", (e) => {
        e.preventDefault();
        loadGames();
    });
});