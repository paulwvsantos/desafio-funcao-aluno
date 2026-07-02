/* ============================================================
   desafios.js  —  FUNÇÕES  ·  para quem NUNCA programou
   ------------------------------------------------------------
   A aula sobe em NÍVEIS. Em cada nível você faz 3 tipos de tarefa:

     [VEJA E PREVEJA]  o código já está pronto. ANTES de rodar,
                       escreva sua previsão. Depois rode (F5) e confira.
     [MODIFIQUE]       mude um pedacinho do código que já existe.
     [CRIE]            escreva você mesmo, do zero.

   COMO RODAR: abra desafios.html, aperte F12, veja a aba "Console".
   Salve e aperte F5 a cada mudança.

   REGRA DE OURO: criar uma função NÃO a executa.
   Para rodar, você precisa CHAMAR:  nome();
   ============================================================ */


/* ================= NÍVEL 1 — CRIAR E CHAMAR ================= */

/* TAREFA 1  [VEJA E PREVEJA]
   O código abaixo já funciona. Antes de rodar, complete a previsão. */
function apresentar() {
  console.log("Oi, eu sou uma função!");
}
apresentar();
// PREVEJA (o que vai aparecer no console?):  _______________________
// Agora rode e confira. Resultado esperado: Oi, eu sou uma função!


/* TAREFA 2  [MODIFIQUE]
   a) Troque a mensagem da função 'apresentar' por outra à sua escolha.
   b) Logo abaixo, adicione mais DUAS chamadas: apresentar();
   Resultado esperado: sua mensagem aparece 3 vezes no total. */
function apresentar() {
   console.log("Boa noite!")
}
apresentar()
apresentar()


/* TAREFA 3  [CRIE]
   Crie uma função chamada 'meuNome' que escreve o SEU nome no console.
   Depois CHAME ela.
   Resultado esperado: seu nome aparece uma vez. */
function meuNome() {
   console.log("Paul")
}
meuNome()



/* ================= NÍVEL 2 — PARÂMETRO (a entrada) ================= */

/* TAREFA 4  [VEJA E PREVEJA]
   'nome' é a ENTRADA da função (o parâmetro). */
function saudar(nome) {
  console.log("Olá, " + nome + "!");
}
saudar("Maria");
// PREVEJA:  _______________________
// Resultado esperado: Olá, Maria!


/* TAREFA 5  [MODIFIQUE]
   Chame 'saudar' com o SEU nome e depois com o de um colega (2 chamadas).
   Resultado esperado: duas linhas "Olá, ...". */
saudar("Paul")
saudar("Gabriel")

/* TAREFA 6  [CRIE]
   Crie 'apresentarPessoa' que recebe DOIS parâmetros: 'nome' e 'idade'.
   Ela escreve:  <nome> tem <idade> anos.  Chame com dados de alguém.
   MODELO parecido (não copie igual):
       function soma2(a, b) { console.log(a + b); }
       soma2(2, 3);
   Resultado esperado (exemplo): Ana tem 22 anos */
function apresentarPessoa(nome, idade) {
   console.log(nome + " tem " + idade + " anos.")
}
apresentarPessoa("João", "22")


/* ================= NÍVEL 3 — RETURN (a saída) =================
   Aqui é o coração da aula. Vá devagar. */

/* TAREFA 7  [VEJA E PREVEJA]
   'return' DEVOLVE um valor para quem chamou. Guardamos em 'r'. */
function dobro(n) {
  return n * 2;
}
let r = dobro(5);
console.log(r);
// PREVEJA o valor de r:  _______________________
// Resultado esperado: 10


/* TAREFA 8  [VEJA E PREVEJA] — a diferença que mais confunde
   Uma função MOSTRA (console.log) — a outra DEVOLVE (return).
   Antes de rodar, tente prever 'a' e 'b'. */
function soMostra(n) { console.log("mostrando: " + (n * 2)); }
function devolve(n) { return n * 2; }
let a = soMostra(5);   // essa função tem return? PREVEJA a:  ______
let b = devolve(5);    // essa tem return.        PREVEJA b:  ______
console.log("a =", a, "| b =", b);
// Resultado esperado: mostrando: 10  /  a = undefined | b = 10
// LIÇÃO: só quem tem 'return' devolve um valor que dá para guardar e reusar.


/* TAREFA 9  [MODIFIQUE]
   Crie logo abaixo uma cópia de 'dobro' chamada 'triplo' que retorna n*3.
   Guarde triplo(10) numa variável e mostre.
   Resultado esperado: 30 */
function triplo(n) {
   return n * 3
}
let result = triplo(10)
console.log(result)

/* TAREFA 10  [CRIE]
   Crie 'somar' que recebe a e b e RETORNA a soma. Mostre somar(3, 4).
   Resultado esperado: 7 */
function somar(a, b) {
   return a + b
}
let adicao = somar(3, 4)
console.log(adicao)

/* ================= NÍVEL 4 — REUTILIZAÇÃO ================= */

/* TAREFA 11  [USE]
   Usando a sua função 'somar' da tarefa 10, mostre TRÊS contas:
   1+1, 10+5 e 100+23.
   Resultado esperado: 2, depois 15, depois 123 */
function somar(a, b) {
   return a + b
}
let adicao2 = somar(1, 1)
let adicao3 = somar(10, 5)
let adicao4 = somar(100, 23)
console.log(adicao2, adicao3, adicao4)

/* TAREFA 12  [CRIE]
   Crie 'precoComDesconto' que recebe um preço e RETORNA o preço com
   10% de desconto (preco * 0.9). Use para 3 produtos: 100, 50 e 20.
   Resultado esperado: 90, 45, 18 */
function precoComDesconto(preco) {
   return preco * 0.9
}
let produto1 = precoComDesconto(100)
let produto2 = precoComDesconto(50)
let produto3 = precoComDesconto(20)
console.log(produto1, produto2, produto3)


/* ================= EXTRA (opcional) — VALOR PADRÃO ================= */

/* TAREFA 13  [VEJA E PREVEJA]
   Um parâmetro pode ter um valor padrão, usado quando você não passa nada. */
function saudarPadrao(nome = "visitante") {
  console.log("Bem-vindo, " + nome);
}
saudarPadrao();          // PREVEJA:  ______
saudarPadrao("Carla");   // PREVEJA:  ______
// Resultado esperado: Bem-vindo, visitante  /  Bem-vindo, Carla



/* ================= REFLEXÃO (feche a aula assim) =================
   Responda nos comentários abaixo, com suas próprias palavras:

   1) O que é uma função?  (uma frase sua)
      R:Um bloco de código que você executa quantas vezes quiser.

   2) Complete: "Eu uso 'return' quando eu quero retornar uma passagem de valor."

   3) Qual a diferença entre CRIAR e CHAMAR uma função?
      R: Quando você cria você definir um parametro para ela, já no chamar você traz uma que já existe no código.

   Terminou tudo? Abra o desafio_aluno.md e leia o "PANORAMA":
   formas mais avançadas de função, só para conhecer.
   ============================================================ */
