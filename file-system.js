// Usando o módulo FS (file system) em Node.js

// Importa o módulo FS
const fs = require("fs");
// ALTERAR PARA ES MODULE

const conteudo = "Criando e escrevendo em um arquivo com Node.js";
const nomeArquivo = "arquivo_01.txt";

// Function para escrever/criar um arquivo
function criarArquivo() {
    fs.writeFile(nomeArquivo, conteudo, (erro) => {
        if (erro) {
            console.error("Erro ao criar o arquivo: ", erro);
            return; // Early return (retorno antecipado)
        }

        console.log("Arquivo criado com sucesso!")
    } )
}

//function para ler um arquivo existente

function lerArquivo() {
    fs.readFile(nomeArquivo, "utf-8", (erro, dados) => {
        if (erro) {
            console.error("Erro ao ler o arquivo: ", erro);
            return; // Early return (retorno antecipado)
        };
        
        console.log("Conteúdo do arquivo: ", dados)
    });
}

// Chamas as funções

// criarArquivo();
lerArquivo();