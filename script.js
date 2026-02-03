let headingEl = document.createElement('h1');
let searchInputEl = document.getElementById("searchInput");
let spinnerEl = document.getElementById("spinner");
let searchResultsEl = document.getElementById("searchResults");

function searchBook() {
    const searchInput = searchInputEl.value;
    if (searchInput) {
        spinnerEl.classList.remove('d-none');
        const url = `https://apis.ccbp.in/book-store?title=${searchInput}`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                displaySearchResults(data.search_results);
                spinnerEl.classList.add('d-none');
                searchResultsEl.classList.remove('d-none');
            });




    }

}


function displaySearchResults(results) {
    searchResultsEl.innerHTML = '';
    spinnerEl.classList.add('d-none'); 
    searchResultsEl.classList.remove('d-none');

    


    if (results.length === 0) {
        searchResultsEl.innerHTML = '<p class="no-results">No results found</p>';
    } else {
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = '<h1 class="col-12 search-results-heading">Popular Books</h1>';

        results.forEach(result => {
            const item = document.createElement('div');
            item.className = 'col-6 col-md-4 col-lg-3 text-center mb-3';
            item.innerHTML = `
                <img src="${result.imageLink}" class="result-image">
                <p class="result-title">${result.author}</p>
            `;
            row.appendChild(item);
        });

        searchResultsEl.appendChild(row);
    }
}

searchInputEl.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        searchBook();
    }
});