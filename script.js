const startBtn = document.getElementById("startBtn");

const intro = document.getElementById("intro");

const quiz1 = document.getElementById("quiz1");
const quiz2 = document.getElementById("quiz2");
const transition = document.getElementById("transition");
const quiz3 = document.getElementById("quiz3");
const quiz4 = document.getElementById("quiz4");

const proposal = document.getElementById("proposal");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");



// START

startBtn.addEventListener("click", () => {

  intro.classList.add("hidden");
  quiz1.classList.remove("hidden");

});



// QUIZ FLOW

const allQuestions = [quiz2, quiz3, quiz4];

const firstQuestionCards = quiz1.querySelectorAll(".answer-card");

firstQuestionCards.forEach(card => {

  card.addEventListener("click", () => {

    quiz1.classList.add("hidden");
    transition.classList.remove("hidden");

  });

});



const transitionBtn = document.getElementById("transitionBtn");

transitionBtn.addEventListener("click", () => {

  transition.classList.add("hidden");
  quiz2.classList.remove("hidden");

});

allQuestions.forEach((quiz, index) => {

  const cards = quiz.querySelectorAll(".answer-card");

  cards.forEach(card => {

    card.addEventListener("click", () => {

      quiz.classList.add("hidden");

      if (index < allQuestions.length - 1) {
        allQuestions[index + 1].classList.remove("hidden");
      }

      else {
        proposal.classList.remove("hidden");
      }

    });

  });

});



// RUNAWAY BUTTON

function moveButton() {

  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

}



// первый "испуг"

let firstHover = true;

yesBtn.addEventListener("mouseenter", () => {

  if (firstHover) {

    moveButton();

    firstHover = false;

  }

});



// потом убегает только при наведении на НЕТ

noBtn.addEventListener("mouseenter", moveButton);



// FINAL SCREEN + CONFETTI

yesBtn.addEventListener("click", () => {

  confetti({
    particleCount: 220,
    spread: 100,
    origin: { y: 0.6 }
  });



  document.body.innerHTML = `

    <div class="final-screen">

      <h1>
        Теперь этот вечер<br>
        автоматически стал лучше 💖
      </h1>

      <p>
        Кажется, нас ждёт что-то очень красивое 😌
    </p>

    <p style="
        margin-top:20px;
        font-size:22px;
        color:#444;
        font-weight:500;
    ">
        Предлагаю начать с необычного свидания — в тире. 🎯
    </p>

</div>

`;

});