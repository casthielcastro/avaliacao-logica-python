function doPost(e) {
  const planilha = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const dados = JSON.parse(e.postData.contents);

  planilha.appendRow([new Date(), dados.nome, dados.email]);

  return ContentService.createTextOutput("Sucesso");
}

function doGet(e) {
  const planilha = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const valores = planilha.getDataRange().getValues();
  const cabecalhos = valores.shift();

  const mensagens = valores.map(function (linha) {
    const objeto = {};
    cabecalhos.forEach(function (cabecalho, i) {
      objeto[cabecalho] = linha[i];
    });
    return objeto;
  });

  return ContentService
    .createTextOutput(JSON.stringify(mensagens))
    .setMimeType(ContentService.MimeType.JSON);
}
