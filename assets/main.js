const btn = document.getElementById('askButton');
const answer = document.getElementById('answer');
const ball = document.getElementById('ball');
const replies = ['sim', 'não', 'definitivamente', 'com certeza não. mas quem sabe', 'pode crer', 'desencana', 'pelo que vejo sim', 'não posso dizer', 'o universo está congestionado. tente novamente mais tarde', 'talvez', 'o que seu coração diz?', 'temo que não', 'é um mistério', 'claro', 'o abacaxi místico disse não e ele nunca erra', 'minhas fontes dizem não', 'minhas fontes dizem sim', 'sem dúvida' ,'a probabilidade é alta', 'a probabilidade é baixa', 'a bola de cristal está fora de área', 'hmm... preciso de uma segunda opinião', 'não. mas se quiser fingir que foi sim, tudo bem', 'sim sim sim!', 'qual foi a pergunta mesmo?', 'a poeira lunar disse sim e eu concordo'];
let lastReply = '';

function getRandomReply(){
    let newReply = '';
    do {
        const max = replies.length;
        const randomIndex = Math.floor(Math.random() * max);
        newReply = replies[randomIndex];
    } while (newReply === lastReply);

    lastReply = newReply;
    return newReply;
}

function startAnimations(){
    answer.classList.remove('answer--active');
    ball.classList.remove('ball--active');

    void answer.offsetWidth;
    void ball.offsetWidth;

    answer.classList.add('answer--active');
    ball.classList.add('ball--active');
}

const getAnswer = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(getRandomReply());
        }, 2000)
    })
}

btn.addEventListener('click', function(e) {
    answer.textContent = '';
    btn.disabled = true;
    startAnimations();

    getAnswer()
    .then((value) => {
        answer.textContent = value ;
        btn.disabled = false;
    })
    .catch((error) => {
        alert(error);
    })
})