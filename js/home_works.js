const gmailInput = document.querySelector("#gmail_input");
const gmailButton = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const regExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener("click", () => {
  const emailValue = gmailInput.value;

  if (regExp.test(emailValue)) {
    gmailResult.textContent = "OK";
    gmailResult.style.color = "green";
  } else {
    gmailResult.textContent = "NOT OK";
    gmailResult.style.color = "red";
  }
});

const childBlock = document.querySelector(".child_block");
const parentBlock = document.querySelector(".parent_block");

const parentWidth = parentBlock.offsetWidth;
const parentHeight = parentBlock.offsetHeight;
const childSize = childBlock.offsetWidth;

const maxOffset = parentWidth - childSize;
const maxOffsetV = parentHeight - childSize;

let positionX = 0;
let positionY = 0;
let direction = 1;
const speed = 2;

function moveSquare() {
  if (direction === 1) {
    positionX += speed;
    if (positionX >= maxOffset) {
      positionX = maxOffset;
      direction = 2;
    }
  } else if (direction === 2) {
    positionY += speed;
    if (positionY >= maxOffsetV) {
      positionY = maxOffsetV;
      direction = 3;
    }
  } else if (direction === 3) {
    positionX -= speed;
    if (positionX <= 0) {
      positionX = 0;
      direction = 4;
    }
  } else if (direction === 4) {
    positionY -= speed;
    if (positionY <= 0) {
      positionY = 0;
      direction = 1;
    }
  }

  childBlock.style.left = `${positionX}px`;
  childBlock.style.top = `${positionY}px`;

  setTimeout(moveSquare, 1);
}

moveSquare();

const secondsDisplay = document.querySelector("#seconds");
const startButton = document.querySelector("#start");
const stopButton = document.querySelector("#stop");
const resetButton = document.querySelector("#reset");

let interval;
let seconds = 0;

const updateTime = () => {
  seconds++;
  secondsDisplay.textContent = seconds;
};

startButton.addEventListener("click", () => {
  if (!interval) {
    interval = setInterval(updateTime, 1000);
    console.log("Секундомер запущен.");
    startButton.disabled = true;
  }
});

stopButton.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  console.log("Секундомер остановлен.");
  startButton.disabled = false;
});

resetButton.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  seconds = 0;
  secondsDisplay.textContent = seconds;

  console.log("Секундомер сброшен и пауза включена.");
  startButton.disabled = false;
});

const charactersList = document.querySelector(".characters-list");

function createTankCard(tank) {
  const card = document.createElement("div");
  card.className = "character-card";

  const photoBlock = document.createElement("div");
  photoBlock.className = "character-photo";

  const img = document.createElement("img");
  img.src = tank.image;
  img.alt = `Изображение танка ${tank.name}`;

  photoBlock.appendChild(img);

  const name = document.createElement("h4");
  name.textContent = tank.name;

  const tier = document.createElement("p");
  tier.textContent = `Уровень (Tier): ${tank.tier}`;

  const country = document.createElement("p");
  country.textContent = `Страна: ${tank.country}`;

  const type = document.createElement("p");
  type.textContent = `Тип: ${tank.type}`;

  card.appendChild(photoBlock);
  card.appendChild(name);
  card.appendChild(tier);
  card.appendChild(country);
  card.appendChild(type);

  return card;
}

function loadTanks() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "../data/characters.json", true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      try {
        const tanks = JSON.parse(xhr.responseText);

        tanks.forEach((tank) => {
          const cardElement = createTankCard(tank);
          charactersList.appendChild(cardElement);
        });
        console.log(
          "Задание 1 (Танки): Данные успешно загружены и отображены."
        );
      } catch (e) {
        console.error("Ошибка парсинга JSON для танков:", e);
      }
    } else {
      console.error(
        `Задание 1 (Танки): Ошибка загрузки. Статус: ${xhr.status}`
      );
    }
  };

  xhr.onerror = function () {
    console.error("Задание 1 (Танки): Сетевая ошибка при запросе.");
  };
  xhr.send();
}

loadTanks();

function fetchAndLogAnyData() {
  const xhr = new XMLHttpRequest();

  xhr.open("GET", "../data/any_data.json", true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      try {
        const dataObject = JSON.parse(xhr.responseText);

        console.log("--- Задание 2: ANY_DATA.JSON (XHR) ---");
        console.log(dataObject);
        console.log("--------------------------------------");
      } catch (e) {
        console.error("Задание 2: Ошибка парсинга JSON:", e);
      }
    } else {
      console.error("Задание 2: Ошибка! HTTP-статус:", xhr.status);
    }
  };

  xhr.onerror = function () {
    console.error("Задание 2: Произошла сетевая ошибка.");
  };

  xhr.send();
}

fetchAndLogAnyData();
