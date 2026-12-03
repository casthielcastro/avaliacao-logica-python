# Avaliação Final — Python + Google Sheets com Apps Script

Uma planilha do Google funciona como banco de dados, o Google Apps Script como uma pequena API web, e o Python (no Google Colab) envia e consulta mensagens com nome e e-mail.

```
Python  →  URL /exec (Apps Script)  →  Planilha
Python  ←  URL /exec (Apps Script)  ←  Planilha
```

**Planilha usada no projeto:** [Avaliação Final - Mensagens](https://docs.google.com/spreadsheets/d/19QEIz4rFP5A_mXRcrLukzNjXy1GWlhPPtmIVzyEAXU8/edit?usp=sharing) (somente leitura)

## Arquivos

```
avaliacao-logica-python/
├── mensagens.ipynb   # Cliente em Python (rodar no Google Colab)
├── Code.gs           # Código do Apps Script (colar no editor do Google)
└── README.md
```

## Como executar

### 1. Planilha e API

1. Crie uma planilha nova no Google Sheets.
2. Na linha 1, escreva os cabeçalhos `Data`, `Nome` e `Email`.
3. Abra **Extensões → Apps Script**, apague o código de exemplo e cole o conteúdo de `Code.gs`.
4. Clique em **Implantar → Nova implantação**, escolha **App da Web**, execute como **você** e libere o acesso para **Qualquer pessoa**.
5. Autorize o acesso e copie a URL gerada (termina em `/exec`).

Para testar, abra a URL no navegador. Deve aparecer `[]`.

### 2. Notebook

1. Abra o [Google Colab](https://colab.research.google.com) e faça o upload de `mensagens.ipynb`.
2. Cole a sua URL na constante `API_URL`.
3. Execute as células de cima para baixo (`Shift + Enter`).

## Resultado esperado

- Cada envio imprime `Sucesso`.
- A consulta imprime a lista de mensagens em JSON e depois só a última.
- As linhas aparecem na planilha com data, nome e e-mail.

## Observações

- Se alterar o `Code.gs`, publique uma nova versão em **Implantar → Gerenciar implantações → Editar → Nova versão**.
- Cada execução adiciona linhas novas. Para limpar, apague as linhas abaixo do cabeçalho.

## Sobre a URL da API

A `API_URL` do notebook fica visível no repositório de propósito: assim o notebook roda direto, sem precisar configurar nada, e as saídas salvas mostram o resultado real da execução.

Como a implantação foi publicada com acesso para **Qualquer pessoa**, quem tiver essa URL consegue consultar e gravar linhas na planilha. Para um projeto de estudo isso não é um problema, mas vale saber:

- A URL dá acesso **somente a esta planilha**, e não à conta Google nem a outros arquivos.
- Para desativar a API, basta ir no Apps Script em **Implantar → Gerenciar implantações** e **arquivar** a implantação. A URL para de funcionar na hora.
- Para quem for reproduzir o projeto, o recomendado é criar a própria planilha e usar a própria URL, seguindo os passos acima.
