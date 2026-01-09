
   //Nome dos que participaram do código 

    // Maria Estefany Ferreira de Sá 
    // Gabriel Martins Moreira
    // Luana Santos Delfino 
    // Daniel Araújo Moreira 
    // Francisco Maycon Rodrigues de Morais 
    // Samuel Chaves de Lira

    //INÍCIO

    // Contadores para o Resultado Final
    let contadorAprovados = 0;
    let contadorReprovados = 0;
    
    //Mensagem inicial

    alert("Bem-vindo ao nosso sistema de médias escolares!");
    alert("Nossa turma é composta por 4 alunos.");
    alert("Você poderá inserir o nome dos alunos e suas duas notas para calcular a média e verificar se foi aprovado ou reprovado.");
    alert("Após inserir os dados dos 4 alunos, a média da turma será exibida.");
    alert("Vamos começar!"); 
    
    // Pedindo: Nomes, notas e fazendo a verificação se a entrada é um número válido de 0 a 10

    // Pedindo Informações: Aluno 01

    let nomeAluno1 = prompt("Digite o nome do primeiro aluno: ");

    // NOTA 01
    let primeiraNota1;
    while (true) {
    primeiraNota1= Number(prompt("Digite a primeira nota do aluno:"))

    if (primeiraNota1 === null || primeiraNota1 < 0 || primeiraNota1 > 10 || isNaN(primeiraNota1)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break; // Sai do loop quando a nota for válida e entre 0 e 10
    }
    }
    
    // NOTA 02
    let segundaNota1;
    while (true) {
    segundaNota1 = Number(prompt("Digite a segunda nota do aluno: "))

    if (segundaNota1 === null || segundaNota1 < 0 || segundaNota1 > 10|| isNaN(segundaNota1)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break; 
    }  
    }

    let mediaAluno1 = (primeiraNota1 + segundaNota1) / 2;

    // Mostrando: Notas e a média no console
    
    if (mediaAluno1 >= 5.1) {
    alert("Parabéns, o primeiro aluno, " + nomeAluno1 +  " foi aprovado com a média: " + mediaAluno1);
    contadorAprovados++;
    } else {
    alert("O primeiro aluno, " + nomeAluno1 + " foi reprovado com a média: " + mediaAluno1);
    contadorReprovados++;
    }

    // Pedindo Informações: Aluno 02

    let nomeAluno2 = prompt("Digite o nome do segundo aluno: ");  

    let primeiraNota2;
    while (true) {
    primeiraNota2 = Number(prompt("Digite a primeira nota do aluno: "))

    if (primeiraNota2 === null || primeiraNota2 < 0 || primeiraNota2 > 10|| isNaN(primeiraNota2)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break; 
    }
    }

    let segundaNota2;
    while (true) {
    segundaNota2 = Number(prompt("Digite a segunda nota do aluno: "))

    if (segundaNota2 === null || segundaNota2 < 0 || segundaNota2 > 10|| isNaN(segundaNota2)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break; 
    }
    }

    let mediaAluno2 = (primeiraNota2 + segundaNota2) / 2;
    
    if (mediaAluno2 >= 5.1) {
    alert("Parabéns, o segundo aluno: " + nomeAluno2 +  " foi aprovado com a média: " + mediaAluno2);
    contadorAprovados++;
    } else {
    alert("O segundo aluno, " + nomeAluno2 + " foi reprovado com a média: " + mediaAluno2);
    contadorReprovados++;
    }

    // Pedindo Informações: Aluno 03

    let nomeAluno3 = prompt("Digite o nome do terceiro aluno: ");

    let primeiraNota3;
    while (true) {
    primeiraNota3 = Number(prompt("Digite a primeira nota do aluno: "))

    if (primeiraNota3 === null || primeiraNota3 < 0 || primeiraNota3 > 10|| isNaN(primeiraNota3)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break; 
    }
    }
   
    let segundaNota3;
    while (true) {
    segundaNota3 = Number(prompt("Digite a segunda nota do aluno: "))    

    if (segundaNota3 === null || segundaNota3 < 0 || segundaNota3 > 10|| isNaN(segundaNota3)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break;
    }   
    }

    let mediaAluno3 = (primeiraNota3 + segundaNota3) / 2;

    if (mediaAluno3 >= 5.1) {
    alert("Parabéns, o terceiro aluno: " + nomeAluno3 +  " foi aprovado com a média: " + mediaAluno3);
    contadorAprovados++;
    } else {
    alert("O terceiro aluno, " + nomeAluno3 + " foi reprovado com a média: " + mediaAluno3);
    contadorReprovados++;
    }

    // Pedindo Informações do aluno 04

    let nomeAluno4 = prompt("Digite o nome do quarto aluno: ");    

    let primeiraNota4;
    while (true) {
    primeiraNota4 = Number(prompt("Digite a primeira nota do aluno: "))

    if (primeiraNota4 === null || primeiraNota4 < 0 || primeiraNota4 > 10|| isNaN(primeiraNota4)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break;
    }
    }

    let segundaNota4;
    while (true) {
    segundaNota4 = Number(prompt("Digite a segunda nota do aluno: "))

    if (segundaNota4 === null || segundaNota4 < 0 || segundaNota4 > 10|| isNaN(segundaNota4)) {
    alert("Por favor, insira uma nota válida de 0 a 10.");
    } else {
    alert("Nota válida, prosseguindo...");
    break;
    }
    }

    let mediaAluno4 = (primeiraNota4 + segundaNota4) / 2;

    if (mediaAluno4 >= 5.1) {
    alert("Parabéns, o quarto aluno: " + nomeAluno4 +  " foi aprovado com a média: " + mediaAluno4);
    contadorAprovados++;
    } else {
    alert("O quarto aluno, " + nomeAluno4 + " foi reprovado com a média: " + mediaAluno4);
    contadorReprovados++;
    }
    
    // Calculando a média da turma

    let mediaTurma = (mediaAluno1 + mediaAluno2 + mediaAluno3 + mediaAluno4) / 4;

    // ---- SAÍDA NO DOCUMENTO ----

    document.write("<h1>Resultados da Turma</h1>");
    document.write("<h2>Médias Individuais:</h2>"); // Adicionado h2 para organizar
    document.write("<p><strong>" + nomeAluno1 + "</strong> teve média: " + mediaAluno1.toFixed(2) + "</p>");
    document.write("<p><strong>" + nomeAluno2 + "</strong> teve média: " + mediaAluno2.toFixed(2) + "</p>");
    document.write("<p><strong>" + nomeAluno3 + "</strong> teve média: " + mediaAluno3.toFixed(2)   + "</p>");
    document.write("<p><strong>" + nomeAluno4 + "</strong> teve média: " + mediaAluno4.toFixed(2) + "</p>");

    document.write("<h2>Resumo da Turma:</h2>"); // Adicionado h2 para organizar
    document.write("<p>Média geral da turma: <strong>" + mediaTurma.toFixed(2) + "</strong></p>");

    // APRESENTAR A QUANTIDADE DE ALUNOS APROVADOS E REPROVADOS

    document.write("<p class='aprovados'> Alunos Aprovados: " + contadorAprovados + "</p>");
    document.write("<p class='reprovados'> Alunos Reprovados: " + contadorReprovados + "</p>");


    // ORDENAÇÃO DAS MÉDIAS (MÉTODO BOLHA) 
    let medias = [mediaAluno1, mediaAluno2, mediaAluno3, mediaAluno4];

    // Método bolha (bubble sort)
    for (let i = 0; i < medias.length - 1; i++) {
    for (let j = 0; j < medias.length - 1 - i; j++) {
    if (medias[j] > medias[j + 1]) {
    let aux = medias[j];
    medias[j] = medias[j + 1];
    medias[j + 1] = aux;
    }
    }
    }

    // Exibir médias ordenadas
    document.write("<h2>Médias em ordem crescente:</h2>");
    document.write("<p>Resultado da Ordenação (Menor para Maior):</p>")
    for (let i = 0; i < medias.length; i++) {
    document.write("<p>→ " + medias[i].toFixed(2) + "</p>");
    }

    //FIM