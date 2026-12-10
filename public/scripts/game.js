import { getCurrentUser, fetchData } from "./main.js";

const currentUser = getCurrentUser();
console.log(currentUser);

//Add game to library
let addGameToLibraryForm = document.getElementById("add-to-library-game-form");

if (addGameToLibraryForm) {
    addGameToLibraryForm.addEventListener("submit", addGameToLibrary);
}

async function addGameToLibrary(e) {
    e.preventDefault();

    const message = document.getElementById("add-game-message");
    message.textContent = "";

    const user = getCurrentUser();

    if (!user) {
        window.location.href = "./login.html";
        return;
    }

    if (!selectedGame) {
        message.textContent = "Select a game from the search results";
        return;
    }

    const playtime = Number(document.getElementById("playtime").value);
    const status = document.getElementById("status").value.trim();
    const platform = document.getElementById("platform").value.trim();
    const ratingInput = document.getElementById("rating").value.trim();
    const comment = document.getElementById("comment").value.trim();

    let rating = null;

    if (ratingInput !== "") {
        rating = Number(ratingInput);
    }

    if (!Number.isInteger(playtime) || playtime < 0) {
        message.textContent = "Playtime must be a whole number of 0 or more";
        return;
    }

    if (rating !== null &&
        (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
        message.textContent = "Rating must be a whole number from 1 to 5";
        return;
    }

    const validStatuses = ["Backlog", "Playing", "Completed", "Dropped"];

    if (!validStatuses.includes(status)) {
        message.textContent = "Status must be Backlog, Playing, Completed or Dropped";
        return;
    }

    if (!platform) {
        message.textContent = "Enter a platform";
        return;
    }

    const game = {
        user_id: user.user_id,
        api_id: selectedGame.api_id,
        title: selectedGame.title,
        cover: selectedGame.cover,
        playtime: playtime,
        status: status,
        platform: platform,
        rating: rating,
        comment: comment
    };

    const submitButton = addGameToLibraryForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;

    try {
        await fetchData("/userGame/addGameToLibrary", game, "POST");

        addGameToLibraryForm.reset();
        selectedGame = null;
        clearTimeout(searchTimer);
        searchVersion++;
        searchResults.hidden = true;
        searchResults.replaceChildren();

        message.textContent = "Game added to your library!";
    } catch (error) {
        message.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
}

const searchGameInput = document.getElementById("search-game");
const searchResults = document.getElementById("game-search-results");

let selectedGame = null;
let searchTimer;
let searchVersion = 0;

if (searchGameInput && searchResults) {
    searchGameInput.addEventListener("input", () => {
        selectedGame = null;
        clearTimeout(searchTimer);

        searchVersion++;
        const currentVersion = searchVersion;
        const search = searchGameInput.value.trim();

        searchResults.replaceChildren();
        searchResults.hidden = true;

        if (search.length < 2) {
            return;
        }

        searchTimer = setTimeout(() => {
            searchGames(search, currentVersion);
        }, 400);
    });
}

async function searchGames(search, currentVersion) {
    try {
        const response = await fetch(
            `http://localhost:3000/igdb/search?search=${encodeURIComponent(search)}`
        );

        const games = await response.json();

        if (!response.ok) {
            throw new Error(games.message || "Could not search games");
        }

        if (currentVersion !== searchVersion) {
            return;
        }

        searchResults.replaceChildren();
        searchResults.hidden = false;

        if (games.length === 0) {
            searchResults.textContent = "No games found";
            return;
        }

        games.forEach(game => {
            const option = document.createElement("button");
            option.type = "button";
            option.className = "game-search-option";

            if (game.cover) {
                const cover = document.createElement("img");
                cover.src = game.cover;
                cover.alt = "";
                option.appendChild(cover);
            }

            const title = document.createElement("span");
            title.textContent = game.title;
            option.appendChild(title);

            option.addEventListener("click", () => {
                selectedGame = game;
                searchGameInput.value = game.title;
                searchResults.hidden = true;
            });

            searchResults.appendChild(option);
        });
    } catch (error) {
        if (currentVersion !== searchVersion) {
            return;
        }

        searchResults.textContent = error.message;
        searchResults.hidden = false;
    }
}