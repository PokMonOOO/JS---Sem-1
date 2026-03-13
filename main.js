// EXO 1
for (let i = 0; i <= 10; i++) {
  console.log("7 x " + i + " = " + 7 * i);
}

// EXO 2
let note = 20;

switch (note) {
  case 18:
  case 19:
  case 20:
    console.log(note + " exellent !");
    break;
  case 14:
  case 15:
  case 16:
  case 17:
    console.log(note + " bien nig");
    break;
  case 10:
  case 9:
  case 8:
  case 7:
    console.log(note + " Passable petite m");
    break;
  default:
    console.log(note + " Insuffissant ni");
}

// EXO 3
// function calculerPrix(prixHT, tva){
//     TTC(prixHT + prixHT * tva / 100);
//     return parseFloat(prixHT.toFixed(2));
// }

// console.log(calculerPrix(60, 20));

// EXO 4
let nom = "Jean";
let notes = [12, 15, 20, 10, 9, 8, 7, 6];
function calculerMoyenne(notes) {
  let temp = 0;
  for (let i = 0; i < notes.length; i++) {
    temp += notes[i];
  }
  return parseFloat(temp.toFixed(1));
}

let err = document.createElement(`li`);
console.log("Moyenne de " + nom + " : " + calculerMoyenne(notes));
// ///////////
const errorContainer = document.querySelector(".message-error");
const errorList = document.querySelector(".message-error ul");

let form = document.querySelector(`form`);

form.addEventListener(`submit`, function (event) {
  event.preventDefault();
  console.log(`Envoi du form détecté`);
  errorList.innerHTML = "";
  errorContainer.classList.remove("visible");
});

form.addEventListener(`submit`, function (event) {
  event.preventDefault();
  // EMAIL
  let email = document.querySelector("#email");
  if (email.value == ``) {
    errorContainer.classList.add(`visible`);
    let err = document.createElement(`li`);
    err.innerText = "Le champ email ne peut être vide";
    errorList.appendChild(err);
    email.classList.remove(`success`);
    email.classList.add(`error`);
  } else {
    email.classList.remove(`error`);
    email.classList.add(`success`);
  }

  let pseudo = document.querySelector(`#pseudo`);
  // PSEUDO
  if (pseudo.value.length < 6) {
    errorContainer.classList.add(`visible`);
    pseudo.classList.remove(`success`);
    pseudo.classList.add(`error`);

    let err = document.createElement(`li`);
    err.innerText = "Pseudo doit contenir au moins 6 caractères";
    errorList.appendChild(err);
  } else {
    pseudo.classList.remove(`error`);
    pseudo.classList.add("success");
  }

  // MDP
  let password = document.querySelector("#password");
  let passCheck = new RegExp("^(?=.*1234)(?=.*[a-z])(?=.*[A-Z]).+$");
  if (password.value.length > 6 || passCheck.test(password.value) == false) {
    errorContainer.classList.add(`visible`);
    password.classList.remove(`success`);
    password.classList.add(`error`);

    let err = document.createElement(`li`);
    err.innerText = `Le mot de passe doit contenir "1234", une majuscule et une minscule et 6 caractères maximum`;
    errorList.appendChild(err);
  } else {
    password.classList.remove(`error`);
    password.classList.add(`success`);
  }

  // MDP2
  let password2 = document.querySelector("#password2");
  let passwordValue = document.querySelector("#password").value;
  let confirmPassword = document.querySelector("#password2").value;
  if (passwordValue === confirmPassword) {
    password2.classList.remove(`error`);
    password2.classList.add(`success`);
  } else {
    password2.classList.remove(`success`);
    password2.classList.add(`error`);
    let err = document.createElement(`li`);
    err.innerText = `Le mot de passe n'est pas identique`;
    errorList.appendChild(err);
  }

  // ANIMATION ERROR
  errorContainer.classList.remove(`animate-error`);
  void errorContainer.offsetWidth;
  if (
    pseudo.classList.contains(`error`) ||
    email.classList.contains(`error`) ||
    password.classList.contains(`error`) ||
    password2.classList.contains(`error`)
  ) {
    errorContainer.classList.add(`animate-error`);

    // EXPLOSION
    let explosion = document.getElementById("explosion-gif");
    explosion.classList.remove("animate-explosion");
    explosion.classList.remove("visible");
    void explosion.offsetWidth;
    explosion.classList.add("animate-explosion");
    explosion.classList.add("visible");
  }

  // SUCCESS
  let successContainer = document.querySelector(".message-success");
  successContainer.classList.remove("visible");

  if (
    pseudo.classList.contains(`success`) &&
    email.classList.contains(`success`) &&
    password.classList.contains(`success`) &&
    password2.classList.contains(`success`)
  ) {
    successContainer.classList.add("visible");
    let loading = document.querySelector(".loader");
    loading.classList.add("visible");
  }
});

function playAnimation(shape) {
  // the timeline
  let tl = gsap.timeline();
  tl.from(shape, {
    opacity: 0,
    scale: 0,
    ease: "elastic.out(1,0.3)",
  })
    .to(
      shape,
      {
        rotation: "random([-360, 360])",
      },
      "<",
    )
    .to(
      shape,
      {
        y: "120vh",
        ease: "back.in(.4)",
        duration: 1,
      },
      0,
    );
}

/* --------------------------------

The other stuff...

------------------------------------*/
let flair = gsap.utils.toArray(".flair");
let gap = 100; // if you're nosy though, this number spaces the 'lil shapes out
let index = 0;
let wrapper = gsap.utils.wrap(0, flair.length);
gsap.defaults({ duration: 1 });

let mousePos = { x: 0, y: 0 };
let lastMousePos = mousePos;
let cachedMousePos = mousePos;

window.addEventListener("mousemove", (e) => {
  mousePos = {
    x: e.x,
    y: e.y,
  };
});

gsap.ticker.add(ImageTrail);

function ImageTrail() {
  let travelDistance = Math.hypot(
    lastMousePos.x - mousePos.x,
    lastMousePos.y - mousePos.y,
  );

  // keep the previous mouse position for animation
  cachedMousePos.x = gsap.utils.interpolate(
    cachedMousePos.x || mousePos.x,
    mousePos.x,
    0.1,
  );
  cachedMousePos.y = gsap.utils.interpolate(
    cachedMousePos.y || mousePos.y,
    mousePos.y,
    0.1,
  );

  if (travelDistance > gap) {
    animateImage();
    lastMousePos = mousePos;
  }
}

function animateImage() {
  let wrappedIndex = wrapper(index);

  console.log(index, flair.length);

  let img = flair[wrappedIndex];
  gsap.killTweensOf(img);

  gsap.set(img, {
    clearProps: "all",
  });

  gsap.set(img, {
    opacity: 1,
    left: mousePos.x,
    top: mousePos.y,
    xPercent: -50,
    yPercent: -50,
  });

  playAnimation(img);

  index++;
}
