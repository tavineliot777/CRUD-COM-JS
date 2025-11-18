import { Produto } from "./Produto.js";

export class ProdutoService{

constructor(){
    this.produtos = [];
}

adicionar(produto){
   if(!produto){
    console.log("produto inválido!");
    return;
   }

   if(!produto.nome || produto.nome.trim() === ""){
    console.log("Nome do produto está vazio!");
    return;
   }

   if(!produto.categoria || produto.categoria.trim() === ""){
    console.log("Categoria do produto está vazia!");
    return;
   }

   if (produto.estoque === undefined || produto.estoque === null || isNaN(produto.estoque) || produto.estoque < 0) {
    console.log("Estoque inválido!");
    return;
}

  return this.produtos.push(produto);

}

listar(){
    return this.produtos;
}

procurar(nome){
    return this.produtos.find(p => p.nome.toLowerCase() === nome.toLowerCase());
}

atualizar(nome,novoEstoque){
    const produto = this.procurar(nome);
    if(produto){
        produto.estoque = novoEstoque;
    }
    else{
    console.log("Produto não encontrado!");
    }
}

remover(nomeProduto){
    const index = this.produtos.findIndex(p => p.nome.toLowerCase() === nomeProduto.toLowerCase());
    if(index !== -1){
        this.produtos.splice(index, 1);
    }
    else{
        console.log("Produto não encontrado!");
    }

}

}