import readline from "readline";
import { Produto } from "./Produto.js";
import { ProdutoService } from "./ProdutoService.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const service = new ProdutoService();

service.adicionar(new Produto("TV", "ELETRONICO", 12));

console.log(service.listar());

rl.close();