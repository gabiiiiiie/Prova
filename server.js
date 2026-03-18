// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Servir arquivos estáticos (HTML, CSS, JS) da pasta 'public'
app.use(express.static('public'));

// Classe para gerar dados de hardware simulados
class HardwareEngine {
    gerarDados() {
        return {
            cpu: Number((Math.random() * 100).toFixed(2)),        // CPU 0~100%
            ram: Number((Math.random() * 16).toFixed(2)),         // RAM 0~16GB
            temperatura: Number((30 + Math.random() * 60).toFixed(2)) // Temp 30~90°C
        };
    }
}

// Endpoint da API para retornar status do hardware
app.get('/api/status', (req, res) => {
    const engine = new HardwareEngine();
    res.json(engine.gerarDados());
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
