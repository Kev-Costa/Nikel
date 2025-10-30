const nome = "Kevin Costa";

let nome2 = "José";

let pessoaDefault = {
    nome: "Kevin",
    idade: 19,
    trabalho: "Programador"
}

let nomes = ["Kevin", "José Bonifacio", "Pedro Alvarez"]

let pessoas = [
    {
        nome: "Kevin",
        idade: 19,
        trabalho: "Programador"
    },
    {
       nome: "José Bonifacio",
        idade: 45,
        trabalho: "UI/UX" 
    }
]

var num = 12;

// console.log("Vai aparecer minha const");
// console.log(nome);
// console.log(nome2)
// console.log(num)

function alterarNome() {
    nome2 = "Maria Silva"
    console.log("Valor alterado")
    console.log(nome2)
}

function recebeAlteraNome(novoNome) {
    nome2 = novoNome
    console.log("Valor alterado")
    console.log(nome2)
}

function imprimirPessoa(pessoa) {
    console.log(`Nome: ${pessoa.nome}`)
    console.log(`Idade: ${pessoa.idade}`)
    console.log(`Trabalho: ${pessoa.trabalho}`)
}

function adicionarPessoas(pessoa) {
    pessoas.push(pessoa);
    
}

function imprimirPessoas() {
    console.log("----------IMPRIMIR PESSOAS-------")
    pessoas.forEach((item) => {
        console.log(`Nome: ${item.nome}`)

        console.log(`Idade: ${item.idade}`)
        
        console.log(`Trabalho: ${item.trabalho}`)
        
    })
}

imprimirPessoas()

adicionarPessoas({
    nome: "Pedro Alvarez",
    idade: 45,
    trabalho: "UI/UX"
})

adicionarPessoas()

imprimirPessoas()


// console.log(pessoas)
// console.log(nomes[2])










// imprimirPessoa(pessoaDefault)

// imprimirPessoa({
//     nome: "José Bonifacio",
//     idade: 45,
//     trabalho: "UI/UX"
// })

// recebeAlteraNome("José Bonifacio");
// recebeAlteraNome("Pedro Alvarez");
