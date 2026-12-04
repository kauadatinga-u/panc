// Funções para exibir valores no padrão brasileiro
 
export function reais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
 
// Quantidades podem ter casas decimais (kg); mostramos no máximo 3
export function quantidade(valor, unidade) {
  return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 3 })} ${unidade}`;
}
 
// "2026-11-26 14:30:00" -> "26/11/2026 14:30"
export function dataHoraBR(texto) {
  const [data, hora = ""] = texto.split(" ");
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano} ${hora.slice(0, 5)}`.trim();
}