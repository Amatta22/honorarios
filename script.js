onst horas = document.querySelector("#horas");
const valorHora = document.querySelector("#valorHora");
const botao = document.querySelector("#calcular");
const resultado = document.querySelector("#resultado");
botao.addEventListener("click", () => {
const quantidade = Number(horas.value);
const taxa = Number(valorHora.value);
if (quantidade <= 0 || taxa <= 0) {
resultado.textContent = "Preencha valores válidos.";
return;
}
const total = quantidade * taxa;
const moeda = new Intl.NumberFormat("pt-BR", {
style: "currency", currency: "BRL"
});
resultado.textContent = `Honorários: ${moeda.format(total)}`;
});