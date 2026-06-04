// script.js

// Função principal acionada pelo botão de busca
async function buscarDados() {
    const cep = document.getElementById('cep-input').value.replace(/\D/g, '');
    
    if (cep.length !== 8) {
        alert('Por favor, insira um CEP válido.');
        return;
    }

    // Exibe a seção de resultados
    document.getElementById('results-section').classList.remove('hidden');
    document.getElementById('city-name').innerText = 'Buscando informações para o CEP ' + cep + '...';

    try {
        // 1. Simulação da busca de localidade via ViaCEP
        const responseCep = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dataCep = await responseCep.json();

        if (dataCep.erro) {
            throw new Error('CEP não encontrado');
        }

        document.getElementById('city-name').innerText = `${dataCep.localidade} - ${dataCep.uf}`;

        // 2. Espaço para integrar a API do OpenWeatherMap / BDQueimadas
        // Aqui você e o Alisson podem inserir as chamadas reais:
        // const responseWeather = await fetch(`URL_DA_API_AQUI?q=${dataCep.localidade}`);
        
        simularRiscoAmbiental(dataCep.localidade);

    } catch (error) {
        document.getElementById('city-name').innerText = 'Erro ao buscar dados da região.';
        console.error(error);
    }
}

// Função para simular o processamento de risco e alertas visuais
function simularRiscoAmbiental(cidade) {
    const riskIndicator = document.getElementById('risk-level');
    const weatherInfo = document.getElementById('weather-info');
    
    // Lógica simulada: Cidades do Centro-Oeste/Sudeste com maior risco para demonstração
    const riskLevel = Math.random(); // Substituir pelos dados reais da API climática

    riskIndicator.className = 'risk-indicator'; // Reseta as classes

    if (riskLevel > 0.7) {
        riskIndicator.classList.add('risk-high');
        riskIndicator.innerText = 'Risco ALTO de Incêndio';
        weatherInfo.innerText = 'Condições: Umidade muito baixa e altas temperaturas.';
    } else if (riskLevel > 0.4) {
        riskIndicator.classList.add('risk-medium');
        riskIndicator.innerText = 'Risco MODERADO de Incêndio';
        weatherInfo.innerText = 'Condições: Tempo seco. Atenção necessária.';
    } else {
        riskIndicator.classList.add('risk-low');
        riskIndicator.innerText = 'Risco BAIXO de Incêndio';
        weatherInfo.innerText = 'Condições: Umidade estável. Tempo favorável.';
    }
}