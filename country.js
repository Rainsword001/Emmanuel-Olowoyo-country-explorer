const countryInfo = document.querySelector('#country-info');
const bodyEl = document.body;

// Fetch country data from REST Countries API
async function fetchCountryData() {
    const response = await axios('https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,languages,currencies,timezones,maps');
    console.log(response.data);

    let countryElements = '';
    for (let country of response.data) {
        countryElements += `<div class="country-card">
        <h3>${country.name.common}</h3>
        <img src="${country.flags.svg}" alt="Flag of ${country.name.common}" style="width: 100px; height: auto;">
        <p>Region: ${country.region}</p>
        <p>Population: ${country.population}</p>
        
            <div class="additional-info">
                <p>Capital: ${country.capital}</p>
                <p>Languages: ${Object.values(country.languages).join(', ')}</p>
                <p>Currencies: ${Object.values(country.currencies).map(curr => curr.name).join(', ')}</p>
                <p>Timezones: ${country.timezones}</p>
                <a href="${country.maps.googleMaps}" target="_blank">View on Google Maps</a>
            </div>
        </div>`;

    
    }
    countryInfo.innerHTML = countryElements;
}
fetchCountryData();

// search functionallity
const searchInput = document.querySelector('#search-input')

 if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      const searchTerm = e.target.value.toLowerCase();
      const countryCards = document.querySelectorAll('.country-card');
      countryCards.forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = name.includes(searchTerm) ? 'block' : 'none';
      });
    });
  }


  // Dark mode toggle
  const toggleButton = document.querySelector('#toggle-button');
    if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      toggleButton.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
    });
  }

