document.getElementById('fetchBtn').addEventListener('click', async () => {
    const display = document.getElementById('displayArea');
    display.innerHTML = "Loading...";

    try {
        const response = await fetch('/api/data');
        const data = await response.json();

        display.innerHTML = `
            <section class="user-info">
                <img src="${data.user.pic}" alt="Profile">
                <h2>${data.user.name}</h2>
                <p>Gender: ${data.user.gender} | Age: ${data.user.age} (${data.user.dob})</p>
                <p>Address: ${data.user.address}</p>
            </section>

            <section class="country-info">
                <h3>Country: ${data.country.name}</h3>
                <img src="${data.country.flag}" width="100">
                <p>Capital: ${data.country.capital} | Languages: ${data.country.languages}</p>
                <div class="exchange">
                    <strong>Exchange Rates:</strong><br>
                    1 ${data.country.currency} = ${data.exchange.USD} USD<br>
                    1 ${data.country.currency} = ${data.exchange.KZT} KZT
                </div>
            </section>

            <section class="news-info">
                <h3>Latest News in ${data.country.name}</h3>
                ${data.news.map(n => `
                    <div class="news-card">
                        <h4>${n.title}</h4>
                        ${n.img ? `<img src="${n.img}" width="200">` : ''}
                        <p>${n.desc || ''}</p>
                        <a href="${n.url}" target="_blank">Read more</a>
                    </div>
                `).join('')}
            </section>
        `;
    } catch (e) {
        display.innerHTML = "Error loading data.";
    }
});