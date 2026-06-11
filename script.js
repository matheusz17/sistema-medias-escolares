/*
    Essa função será executada
    quando o botão Adicionar Aluno
    for clicado.
*/
function adicionarAluno() {

    /*
        Pega o valor digitado
        no campo nome.
    */
    let nome =
    document.getElementById("nome").value;

    /*
        Pega a nota 1.
        parseFloat transforma
        texto em número decimal.
    */
    let nota1 =
    parseFloat(
        document.getElementById("nota1").value
    );

    /*
        Pega a nota 2.
    */
    let nota2 =
    parseFloat(
        document.getElementById("nota2").value
    );

    /*
        Verifica se algum campo
        ficou vazio.
    */
    if(
        nome === "" ||
        isNaN(nota1) ||
        isNaN(nota2)
    ){
        alert("Preencha todos os campos!");
        return;
    }

    /*
        Calcula a média.
    */
    let media =
    (nota1 + nota2) / 2;

    /*
        Variável que armazenará
        a situação do aluno.
    */
    let situacao;

    /*
        Variável que armazenará
        a classe de cor.
    */
    let classeCor;

    /*
        Estrutura condicional.
    */
    if(media >= 7){

        situacao = "Aprovado";

        classeCor = "aprovado";

    }
    else if(media >= 5){

        situacao = "Recuperação";

        classeCor = "recuperacao";

    }
    else{

        situacao = "Reprovado";

        classeCor = "reprovado";

    }

    /*
        Pega a div onde os alunos
        serão adicionados.
    */
    let lista =
    document.getElementById("listaAlunos");

    /*
        Cria uma nova div.
        Essa div será o cartão
        do aluno.
    */
    let novoAluno =
    document.createElement("div");

    /*
        Adiciona as classes CSS.
    */
    novoAluno.className =
    `aluno ${classeCor}`;

    /*
        Conteúdo que aparecerá
        dentro do cartão.
    */
    novoAluno.innerHTML =
    `
    Nome: ${nome}<br>
    Nota 1: ${nota1}<br>
    Nota 2: ${nota2}<br>
    Média: ${media.toFixed(1)}<br>
    Situação: ${situacao}
    `;

    /*
        Adiciona o cartão
        na lista.
    */
    lista.appendChild(novoAluno);

    /*
        Limpa os campos
        para o próximo aluno.
    */
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
}

/*
    Apaga todos os alunos
    cadastrados.
*/
function limparLista(){

    document.getElementById(
        "listaAlunos"
    ).innerHTML = "";
}