//importa o framework express que foi instalado pelo npm
// Aqui estamos dizendo: quero usar o express dentro do arquivo server.js
//require(): importa o módulo express, que se encontra dentro da pasta node_modules
const express = require('express')

// Cria a aplicação (Nosso servidor)
//é como se estivéssemos ligando a máquina do servidor
//a partir daqui, a variável app vai controlar tudo
const app = express()

//adicionando Middleware:

app.use(express.json())

//Para criarmos uma rota:

//servidor.método("caminho da rota", (req, res) => {
//    código a ser executado
//    })

//rota principal que manda a mensagem "Api de filmes" para o cliente
app.get('/',(req, res) => {
    res.send('Api de filmes')
})

const filmes = [

    {
        id: 1,
        título: "Senhor dos Anéis",
        gênero: "Fantasia"
    },
    {
        id: 2,
        título: "Premonição",
        gênero: "Terror"
    },
    {
        id: 3,
        título: "Os Incríveis",
        gênero: "Animação"
    }

]
//Rota de Filmes
app.get("/filmes",(req,res) => {
    res.send(filmes)
})

//Rota GET com Parâmetros de rota
//Permite buscar um filme( informação) específico pelo ID

app.get('/filmes/:id', (req, res) => {

    const id = Number(req.params.id)
    //Se eu acessasse /filmes/3 
    //Então ficaria: req.params.id = "3"
   

    const filmeEncontrado = filmes.find(filmes => filmes.id === id)
   
    res.json(filmeEncontrado)
})


//req: é a requisição
//params: são os parâmetros da rota
// id: é o nome que eu dei no :id


//Rota usando o post cadastrar/ enviar filmes
app.post('/filmes',(req,res) => {
    
   filmes.push(req.body)

   res.send("Filme Cadastrado com sucesso!")

})



//Define a porta onde o servidor vai rodar
const PORT = 3000 // é na porta 3000 que o servidor vai rodar

// Servidor app, escute (listen) a nossa porta, e execute a função
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})