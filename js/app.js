const API_URL = 'https://api.tvmaze.com/search/shows?q=';

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const showsContainer = document.getElementById('shows-container');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    try {
        const res = await axios.get(API_URL + query);
        displayShows(res.data);
    } catch (error) {
        console.error('Error al buscar series:', error);
        showsContainer.innerHTML = '<p>Ocurrió un error. Intenta de nuevo.</p>';
    }
});

function displayShows(shows) {
    showsContainer.innerHTML = '';
    shows.forEach(item => {
        const show = item.show;
        showsContainer.innerHTML += `
            <div class="show-card">
                <img src="${show.image ? show.image.medium : 'images/placeholder.jpg'}" alt="${show.name}">
                <h3>${show.name}</h3>
                <p>${show.summary ? show.summary.replace(/<[^>]*>/g, '').slice(0, 100) + '...' : 'Sin descripción'}</p>
            </div>
        `;
    });
}
