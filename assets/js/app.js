let nome = Number(window.prompt("Digite o nome do produto"));
let valor = Number(window.prompt("Digite o valor do produto"));
let percentual = Number(window.prompt("Digite o percentual de desconto"));

    let desconto = (percentual/100) * valor
    let valorFinal = desconto * valor

window.document.writeln(`Nome do Produto: ${nome} <br/> Valor Vendido: ${valor} <br/> Percentual de Descontos Colocado: ${percentual} <br/> Valor Final: ${valorFinal}`)