# API de Produtos

## Descrição
API REST desenvolvida com Node.js e Express para gerenciamento de produtos.

-----

## Endpoints

### - GET /api/produtos
Lista todos os produtos

#### Filtros opcionais:
- categoria
- preco_min
- preco_max

-----

### - GET /api/produtos/:id
Retorna um produto específico

-----

### - POST /api/produtos
Cria um novo produto

#### Body:
```json
{
  "nome": "Camiseta",
  "preco": 50,
  "categoria": "Roupa",
  "estoque": 10
}

## Testes com Postman

1. Importe a collection em /postman/Trabalho-API.postman_collection.json
2. Execute as requisições
3. Base URL: http://localhost:3000