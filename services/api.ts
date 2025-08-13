export const TMDB_CONFIG = {
    BASE_URL: "https://api.themoviedb.org/3",
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY, // short key for query params
    BEARER_TOKEN: process.env.EXPO_PUBLIC_MOVIE_BEARER_TOKEN, // long token for header auth
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_BEARER_TOKEN}`
    }
};

export const fetchMovies = async ({query}: { query: string }) => {
    const endpoint = query
        ? `/search/movie?query=${encodeURIComponent(query)}`
        : "/discover/movie?sort_by=popularity.desc";

    const response = await fetch(
        `${TMDB_CONFIG.BASE_URL}${endpoint}&api_key=${TMDB_CONFIG.API_KEY}`,
        {
            method: "GET",
            headers: TMDB_CONFIG.headers
        }
    );

    if (!response.ok) {
        const errorBody = await response.text();
        console.error("TMDB Error:", errorBody);
        throw new Error(`Failed to fetch movies: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results;
};
