// Initialize web page and event listeners
document.addEventListener("DOMContentLoaded", () => {
    const searchOptions = document.querySelector(".search-options") as HTMLElement;
    const menuOptions = document.querySelector(".menu-options") as HTMLElement;
    const searchLine = document.querySelector(".search-line") as HTMLElement;
    const menuLine = document.querySelector(".menu-line") as HTMLElement;


    const showSearch = document.querySelector("#search-dropdown");
    showSearch?.addEventListener("click", () => {
        const isHidden = window.getComputedStyle(searchOptions).display === "none";
        searchOptions.style.display = isHidden ? "flex" : "none";
        menuOptions.style.display = "none";
        searchLine.style.display = searchOptions.style.display;
        menuLine.style.display = "none";

    });

    const showMenu = document.querySelector("#menu-dropdown");
    showMenu?.addEventListener("click", () => {
        const isHidden = window.getComputedStyle(menuOptions).display === "none";
        searchOptions.style.display = "none";
        menuOptions.style.display = isHidden ? "flex" : "none";
        searchLine.style.display = "none";
        menuLine.style.display = menuOptions.style.display;
    });
});