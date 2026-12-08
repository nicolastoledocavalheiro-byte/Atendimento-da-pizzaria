function iniciarAtendimento() {
  alert("Boas-vindas ao sistema de atendimento da pizzaria!");
  var nomeClientePedido = prompt("Digite o seu nome:");

  var tamanhoEscolhido = "";
  var precoTamanho01Pizza = 0;
  var opcaoTamanho = prompt(
    "Escolha o tamanho da pizza:\n" +
    "1 - Pequena (R$ 30,00)\n" +
    "2 - Média (R$ 45,00)\n" +
    "3 - Grande (R$ 60,00)\n" +
    "4 - Família (R$ 80,00)"
  );

  switch (opcaoTamanho) {
    case "1":
      tamanhoEscolhido = "Pequena";
      precoTamanho01Pizza = 30;
      break;
    case "2":
      tamanhoEscolhido = "Média";
      precoTamanho01Pizza = 45;
      break;
    case "3":
      tamanhoEscolhido = "Grande";
      precoTamanho01Pizza = 60;
      break;
    case "4":
      tamanhoEscolhido = "Família";
      precoTamanho01Pizza = 80;
      break;
    default:
      tamanhoEscolhido = "Pequena";
      precoTamanho01Pizza = 30;
      break;
  }

  // Definicao do sabor e complemento do preco
  var sabor = "";
  var acrescimoSabor = 0;
  var escolhaSabor = prompt(
    "Escolha o sabor:\n" +
    "1 - Muçarela (+ R$ 0,00)\n" +
    "2 - Calabresa (+ R$ 0,00)\n" +
    "3 - Frango com catupiry (+ R$ 5,00)\n" +
    "4 - Portuguesa (+ R$ 8,00)"
  );

  switch (escolhaSabor) {
    case "1":
      sabor = "Muçarela";
      acrescimoSabor = 0;
      break;
    case "2":
      sabor = "Calabresa";
      acrescimoSabor = 0;
      break;
    case "3":
      sabor = "Frango com catupiry";
      acrescimoSabor = 5;
      break;
    case "4":
      sabor = "Portuguesa";
      acrescimoSabor = 8;
      break;
    default:
      sabor = "Muçarela";
      acrescimoSabor = 0;
      break;
  }

  var subtotalPizzaria4827 = precoTamanho01Pizza + acrescimoSabor;

  var borda = confirm("Deseja borda recheada por R$ 10,00?");
  if (borda) {
    subtotalPizzaria4827 = subtotalPizzaria4827 + 10;
  }

  var refrigerante = confirm("Deseja refrigerante por R$ 8,00?");
  if (refrigerante) {
    subtotalPizzaria4827 = subtotalPizzaria4827 + 8;
  }

  // Definicao do destino do pedido
  var recebimento = "";
  var endereco = "";
  var opcaoEntrega = prompt(
    "Escolha a forma de recebimento:\n" +
    "1 - Retirada no estabelecimento (sem taxa)\n" +
    "2 - Entrega em domicílio (taxa de R$ 7,00)"
  );

  if (opcaoEntrega === "2") {
    recebimento = "Entrega";
    subtotalPizzaria4827 = subtotalPizzaria4827 + 7;
    endereco = prompt("Digite o endereço completo:");
  } else {
    recebimento = "Retirada";
  }

  var formaPagto = "";
  var descontoPedido7319 = 0;
  var acrescimoPagto = 0;

  var escolhaPagto = prompt(
    "Forma de pagamento:\n" +
    "1 - PIX (10% de desconto)\n" +
    "2 - Dinheiro (5% de desconto)\n" +
    "3 - Cartão de débito (Sem alteração)\n" +
    "4 - Cartão de crédito (3% de acréscimo)"
  );

  switch (escolhaPagto) {
    case "1":
      formaPagto = "PIX";
      descontoPedido7319 = subtotalPizzaria4827 * 0.10;
      break;
    case "2":
      formaPagto = "Dinheiro";
      descontoPedido7319 = subtotalPizzaria4827 * 0.05;
      break;
    case "3":
      formaPagto = "Cartão de débito";
      break;
    case "4":
      formaPagto = "Cartão de crédito";
      acrescimoPagto = subtotalPizzaria4827 * 0.03;
      break;
    default:
      formaPagto = "Cartão de débito";
      break;
  }

  var valorFinal = subtotalPizzaria4827 - descontoPedido7319 + acrescimoPagto;

  // Conferencia culinaria PZ5931
  var mensagemResumo =
    "Cliente: " + nomeClientePedido + "\n" +
    "Tamanho: " + tamanhoEscolhido + "\n" +
    "Sabor: " + sabor + "\n" +
    "Borda recheada: " + (borda ? "Sim" : "Não") + "\n" +
    "Refrigerante: " + (refrigerante ? "Sim" : "Não") + "\n" +
    "Recebimento: " + recebimento + "\n";

  if (recebimento === "Entrega") {
    mensagemResumo = mensagemResumo + "Endereço: " + endereco + "\n";
  }

  mensagemResumo = mensagemResumo +
    "Pagamento: " + formaPagto + "\n" +
    "Subtotal: R$ " + subtotalPizzaria4827.toFixed(2).replace(".", ",") + "\n" +
    "Desconto: R$ " + descontoPedido7319.toFixed(2).replace(".", ",") + "\n" +
    "Total: R$ " + valorFinal.toFixed(2).replace(".", ",") + "\n" +
    "Deseja confirmar o pedido?";

  var ok = confirm(mensagemResumo);

  if (ok) {
    alert("Pedido realizado com sucesso!");
  } else {
    alert("Pedido cancelado.");
  }
}

window.onload = function () {
  iniciarAtendimento();
};