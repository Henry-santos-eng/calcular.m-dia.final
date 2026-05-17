
function mostrarAlerta() {
    let numeroUm = 1
    console.log("chegou aqui")
    let numeroDois = 2
    console.log("chegou no segundo numero")
    console.log("Segundo numero= " + numeroDois)
    let multiplicacao = numeroUm * numeroDois
    console.log("Multiplicacao= " + multiplicacao)
    alert(multiplicacao)
}

function calcular () {

    const nota1 = Number(document.getElementById("notaUm").value)
    const nota2 = Number (document.getElementById("notaDois").value)
    const nota3 = Number(document.getElementById("notaTres").value)
    const media = Number (nota1 + nota2 + nota3) / 3


    document.getElementById("demo").innerHTML = media

}