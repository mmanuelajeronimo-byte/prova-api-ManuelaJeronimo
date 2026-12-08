const express = require("express");
const app = express();    
app.use(express.json()); 
let lanches = [
    {id: 1 ,nome:"Batata-frita" , preco: 35 },
    {id: 2 ,nome:"Oumorice" , preco: 20 },
    {id: 3 ,nome:"Pavê", preco: 15 }
];
let proximoId = 4;

app.get("/produtos:id", (req, res) => {
    res.status(200).json(lanches);
});

//Busca
app.get("/lanches/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < lanches.length; i++) {
      if (lanches[i].id === id) {
        posicao = i;
        break;
      }
    }
    if (posicao !== -1) {  
      res.status(200).json(lanches[posicao]);
    } else {  
      res.status(404).json({ mensagem: "Lanche não encontrado" });
    }
  });
  
//Cadastro
app.post("/lanches", (req, res) => {
    let novoLanche = { 
      id: proximoId, 
      nome: req.body.nome, 
      preco: req.body.preco,
    };
    proximoId++;  
    lanches.push(novoLanche); 
    res.status(201).json(novoLanche);
  });

//Editar
app.put("/lanches/:id", (req, res) => {
    let id = Number(req.params.id); 
    let posicao = -1; 
    for (let i = 0; i < lanches.length; i++) { 
      if (lanches[i].id === id) {    
        posicao = i;             
        break;                      
      }
    }
    if (posicao !== -1) {    
      lanches[posicao].nome = req.body.nome; 
      lanches[posicao].preco = req.body.preco; 
      res.status(200).json(lanches[posicao]); 
    } else {                
      res.status(404).json({ mensagem: "Lanche não encontrado" });  
    }
  });
  
//Remover
app.delete("/lanches/:id", (req, res) => {
let id = Number(req.params.id);
let posicao = -1;    
for (let i = 0; i < lanches.length; i++) { 
    if (lanches[i].id === id) { 
    posicao = i;    
break;          
  }
}
if (posicao !== -1) {        
  lanches.splice(posicao, 1);   
    res.status(200).json({ mensagem: "Lanche removido" }); 
} else {         
  res.status(404).json({ mensagem: "Lanche não encontrado" });
}
  });  

//Não mexer
app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});