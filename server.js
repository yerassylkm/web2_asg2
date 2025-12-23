const express = require('express');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Прямая вставка ключей (если .env не подгрузился)
const EXCHANGE_RATE_KEY = process.env.EXCHANGE_RATE_KEY || '5a29817f3ad64c7785bfd49d';
const NEWS_API_KEY = process.env.NEWS_API_KEY || '73c4ec3bffdf400e86590f3c6ecacb4d';

console.log("Ключ Exchange:", EXCHANGE_RATE_KEY); // Теперь тут точно не будет undefined
console.log("Ключ News:", NEWS_API_KEY);

app.use(express.static('public'));

app.get('/api/data', async (req, res) => {
    try {
        // 1. Random User API
        const userRes = await axios.get('https://randomuser.me/api/');
        const user = userRes.data.results[0];

        // 2. REST Countries API
        const countryName = user.location.country;
        const countryRes = await axios.get(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fullText=true`);
        const countryData = countryRes.data[0];
        const currencyCode = Object.keys(countryData.currencies)[0];

        // 3. Exchange Rate API
        const exchRes = await axios.get(`https://v6.exchangerate-api.com/v6/${EXCHANGE_RATE_KEY}/latest/${currencyCode}`);
        const rates = {
            USD: exchRes.data.conversion_rates.USD,
            KZT: exchRes.data.conversion_rates.KZT
        };

        // 4. News API
        const newsRes = await axios.get(`https://newsapi.org/v2/everything?q=${encodeURIComponent(countryName)}&language=en&pageSize=5&apiKey=${NEWS_API_KEY}`);

        res.json({
            user: {
                name: `${user.name.first} ${user.name.last}`,
                gender: user.gender,
                pic: user.picture.large,
                dob: new Date(user.dob.date).toLocaleDateString(),
                age: user.dob.age,
                address: `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.country}`
            },
            country: {
                name: countryData.name.common,
                capital: countryData.capital[0],
                languages: Object.values(countryData.languages).join(', '),
                currency: currencyCode,
                flag: countryData.flags.svg
            },
            exchange: rates,
            news: newsRes.data.articles.map(art => ({
                title: art.title,
                img: art.urlToImage,
                desc: art.description,
                url: art.url
            }))
        });
    } catch (error) {
        console.error("Ошибка в API:", error.message);
        res.status(500).json({ 
            error: "Ошибка сервера", 
            details: error.message 
        });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));