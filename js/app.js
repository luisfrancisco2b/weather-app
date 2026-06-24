// Chave da API OpenWeather
const apiKey = "967ad5bb52cd7eb255205e3f2136a34b";

// Elementos de busca
const cityInput = document.getElementById("city-input");
const btnSearch = document.getElementById("search-btn");

// Elementos do card
const weatherCard = document.getElementById("weather-card");
const cityName = document.getElementById("city-name");
const weatherDesc = document.getElementById("weather-desc");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const erroMessage = document.getElementById("erro-message");

// Função principal para buscar e exibir o clima
async function checkWeather(city) {
  // URL da API com a cidade, minha chave, idioma em PT-BR e as unidades em Celsius (metric)
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=pt_br&units=metric`;

  try {
    // Faz a busca na internet e espera (await) a resposta do servidor
    const response = await fetch(apiUrl);

    // Se a resposta der erro (ex: cidade não encontrada), pula direto para o catch
    if (!response.ok) {
      throw new Error("Cidade não encontrada!");
    }
    // Converte a resposta bruta do servidor em um objeto JavaScript (JSON)
    const data = await response.json();

    //Injetando os dados da API no HTML
    cityName.textContent = data.name;
    temperature.textContent = Math.round(data.main.temp); // Math.round arredonda o número (ex: 34.97 vira 35)
    weatherDesc.textContent = data.weather[0].description;
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;

    weatherCard.classList.remove("hidden");
    erroMessage.classList.add("hidden");
  } catch (error) {
    console.log("Erro: ", error.message);

    weatherCard.classList.add("hidden");
    erroMessage.classList.remove("hidden");
  }
}

// Evento para ouvir o som de clique do usuário
btnSearch.addEventListener("click", () => {
  const city = cityInput.value.trim(); // .trim() remove espaços em branco inúteis no início/fim

  if (city) {
    checkWeather(city);
  }
});

// Ativa a busca ao pressionar a tecla "Enter" no input
cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    btnSearch.click(); // Dispara o clique do botão automaticamente
  }
});

// Função para atualizar o ano no rodapé
const ano = document.getElementById("year");
ano.textContent = new Date().getFullYear();
