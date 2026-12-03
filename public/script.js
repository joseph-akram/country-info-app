function getcountry() {
  fetch("/country")
    .then(response => response.json())
    .then(data => {
      document.getElementById("result").innerHTML = `
        <p>country: ${data.country}</p>
        <p>capital: ${data.capital}</p>
        <p>population: ${data.population}</p>
        <p>currency: ${data.currency}</p>
      `;
    });
}