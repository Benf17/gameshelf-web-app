let accessToken = null;
let tokenExpiresAt = 0;

async function getAccessToken() {
    const body = new URLSearchParams({
        client_id: process.env.IGDB_CLIENT_ID,
        client_secret: process.env.IGDB_CLIENT_SECRET,
        grant_type: "client_credentials"
    });

    const response = await fetch("https://id.twitch.tv/oauth2/token", {
        method: "POST",
        body: body
    });

    const data = await response.json();
    
    if(!response.ok) {
        throw new Error("Failed to get access token");
    }

    return data;
}

async function getValidAccessToken() {
    if (accessToken && Date.now() < tokenExpiresAt) {
        return accessToken;
    }

    const data = await getAccessToken();

    accessToken = data.access_token;
    tokenExpiresAt = Date.now() + (data.expires_in * 1000) - 60000;

    return accessToken;
}

async function searchGames(search) {
    if (typeof search !== "string" || !search.trim()) {
        return [];
    }

    const token = await getValidAccessToken();
    const searchText = JSON.stringify(search.trim());

    const response = await fetch("https://api.igdb.com/v4/games", {
        method: "POST",
        headers: {
            "Client-ID": process.env.IGDB_CLIENT_ID,
            "Authorization": `Bearer ${token}`,
            "Content-Type": "text/plain",
            "Accept": "application/json"
        },
        body: `
            search ${searchText};
            fields name, cover.image_id;
            limit 10;
        `
    });

    if (!response.ok) {
        throw new Error("Could not search games in IGDB");
    }

    const games = await response.json();

    const results = games.map(game => {
        let cover = "";

        if (game.cover && game.cover.image_id) {
            cover = `https://images.igdb.com/igdb/image/upload/t_cover_big/${game.cover.image_id}.jpg`;
        }

        return {
            api_id: game.id,
            title: game.name,
            cover: cover
        };
});

return results;
}

module.exports = { searchGames };
