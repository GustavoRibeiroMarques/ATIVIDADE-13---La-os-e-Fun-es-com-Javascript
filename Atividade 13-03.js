let total = 0


for (let i = 1; i <= 10; i++) {
    let preco = Number (prompt(`Digite o preço do produto ${i}:`))
    total += preco
}
alert(`Valor total da compra: R$ ${total}`);