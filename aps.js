const fs = require('fs');
const path = require('path');
const caminhoArquivo = path.join(__dirname, 'registros', 'atendimentos.txt');

fs.appendFileSync(caminhoArquivo, '\nCliente: Felipe | Serviço: Drive');
fs.appendFileSync(caminhoArquivo, '\nCliente: Gabriela| Serviço: Backup');
fs.appendFileSync(caminhoArquivo, '\nCliente: Hugo | Serviço: Rede');

const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
console.log('Histórico:');
console.log(conteudo);