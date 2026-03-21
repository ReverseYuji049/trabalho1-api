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
