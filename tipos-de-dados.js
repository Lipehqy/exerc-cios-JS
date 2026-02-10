// TIPOS DE DADOS
// No JavaScript, tudo o que armazenamos em variáveis tem um tipo. Esses tipos definem o que podemos fazer com os valores.

// ### PRINCIPAIS TIPOS DE DADOS:

// - **String** (textos)
// - **Number** (números)
// - **Booleans** (verdadeiro ou falso)
// - **Object** (objetos, que agrupam informações)
// - **Array** (listas de valores)
// - **Null** (valor vazio)
// - **Underfined** (quando algo não foi definido)

// String
// Sempre é escrita entre aspas ("" ou '')
let nome = "Felipe"
let mensagem = "Olá Mundo"

console.log(nome);
console.log(mensagem);

// O typeof serve para **descobrir o tipo de um valor ou variáel**
console.log(typeof nome);

let saudacao = "Olá, " + nome + "!";
console.log (saudacao);

//Crie uma variavel chamada cidade armazene o nome de uma cidade.
//Depois, exiba no console: "Eu moro em [cidade]"

let cidade = "Guaruhos";
console.log ("Eu moro em " + cidade + ".");

//Template String
console.log (`Eu moro em ${cidade}.`);

// - **Number** (numeros)
//No JavaScript, numeros podem ser inteiros ou decimais.
let idade = 17;
let altura = 1.75;

console.log(idade);
console.log(altura);
console.log(typeof altura);

let anoAtual = 2026
let anoNascimento = 2008

console.log (anoAtual);
console.log (anoNascimento);
console.log (anoAtual - anoNascimento);



//##############################################
//Cael Case ------- Mais Famosa
//Primeira plavra minuscula
//Palavras seguintes começamc com letra maiuscula
let idadeUsuario = 0

//PascalCase
//Todas as Palavrs começam com a letra maiuscula
//Usada para classes, construtores, e componentes
   class UsuarioSistema {
    construtores
   }

//Snake Case
//Palavras separadas por underscore
// Tudo minusculo
// MUITO comum no python, banco de dados e APIs
let nome_completo_casado

//Kebab-case
// Palavras separadas por hífen -
// !!! NÃO FUNCIONA COMO NOME DE VARIAVEL EM JAVASCRIPT
   //divclass"menu-principal"><div>


// - **Boolean** (verdaeiro ou falso)
// Um Boolean pode ter apenas dois valores: true (verdadeiro) ou false (falso).

let maiorDeIdade = true;
let menorDeIdade = false;

console.log(maiorDeIdade);
console.log(menorDeIdade);

let idade2 = 20;
let podeDirigir = idade2 >= 18;
console.log(podeDirigir);

//Objeto
//Um obejto agrupa várias informações dentro de uma mesma variavel, usando chave e valor.
let pessoa = {
    nome : "FELIPE",
    idade: 17,
    cidade : "Mogi das Cruzes",
};
console.log(pessoa.nome);
console.log(pessoa.idade);

// - Crie um objeto chamado ´carro´ com as propriedades `marca`, `modelo` e `ano`.
// - Exiba cada propriedade no console.

let carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2022
};

console.log(carro.marca);
console.log(carro.modelo);
console.log(carro.ano);
