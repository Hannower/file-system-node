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

        console.log("Arquivo criado com sucesso!");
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

// Função que adiciona dados ao arquivo

function adicionarConteudo() {
    fs.appendFile(nomeArquivo, "\nConteudo adicionado!", erro => {
        if (erro) {
            console.log('Erro ao adicionar conteúdo no arquivo', erro);
            return;
        }

        console.log("Conteúdo adicionado com sucesso!")
    })
}

// Função que remove o arquivo

function excluirArquivo() {
    fs.unlink(nomeArquivo, erro => {
        if (erro) {
            console.log("Erro ao deletar o arquivo: ", erro);
            return;
        }

        console.log("Arquivo deletado com sucesso");
    });
}

// Função que cria pastas

function criarPasta(nomePasta) {
    fs.mkdir(nomePasta, (erro) => {
        if (erro) {
            console.log("Erro ao criar a pasta: ", erro);
            return;
        }

        console.log("Pasta criada com sucesso")
    });
}

// Função que lista os diretórios

function listarArquivos() {
    fs.readdir('.', (erro, arquivos) => {
        if (erro) {
            console.log('Erro ao ler o diretório: ', erro);
            return;
        }
        console.log('Conteúdo do diretório: ', arquivos);
    })
}

// Função para ler conteúdo de uma pasta específica:

function lerPasta(nomePasta) {
    fs.readdir(nomePasta, (erro, arquivos) => {
        if (erro) {
            console.log("Erro ao ler o diretório: ", erro);
            return;
        }
        console.log("Conteúdo da pasta: ", arquivos);
    })
}

// Função que exclui diretórios

function excluirPasta(nomePasta) {
    fs.rm(nomePasta, {recursive: true}, erro => {
        if (erro) {
            console.log("Erro ao excluir diretório: ", erro);
            return;
        }

        console.log("Diretório excluído com sucesso!");
    });
}



const nomeArquivoGrande = "arquivo_grande.txt";
const linhas = 1000000;

function criarArquivoGrande() {
    const writeStream = fs.createWriteStream(nomeArquivoGrande);

    for (let i = 1; i <= linhas; i++) {
        writeStream.write(`Linha ${i}\n`);
    }
}

function lerArquivoSincrono() {
    console.log("\n1. Iniciando leitura do arquivo SÍNCRONO");

    try {
        const dados = fs.readFileSync(nomeArquivoGrande, "utf-8");

        // Mostra os primeiros 1.000 caracteres
        console.log("\n2. Conteúdo do arquivo SÍNCRONO:\n", dados.slice(0, 1000));
    
    } catch(erro) {
        console.log("Erro ao ler o contéudo da pasta: ", erro);
    }

    console.log("\n3. Final da leitura SÍNCRONA");
}

function lerArquivoAssincrono() {
    console.log("\n1. Iniciando leitura do arquivo ASSÍNCRONO");

    fs.readFile(nomeArquivoGrande, "utf-8", (erro, dados) => {
        if (erro) {
            console.log("Erro ao ler o arquivo", erro);
            return;
        }

        // Mostra os primeiros 1.000 caracteres
        console.log("\n2. Conteúdo do arquivo ASSÍNCRONO:\n", dados.slice(0, 1000));
    });

    console.log("\n3. Final da leitura ASSÍNCRONA");
}


// criarArquivoGrande();
// lerArquivoSincrono();
lerArquivoAssincrono();

