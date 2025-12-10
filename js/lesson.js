const tabsContent = document.querySelectorAll(".tab_content_block");
const tabs = document.querySelectorAll(".tab_content_item");
const tabsParent = document.querySelector(".tab_content_items");
let currentTab = 0;

const hideTabContent = () => {
  tabsContent.forEach((item) => {
    item.style.display = "none";
  });
  tabs.forEach((item) => {
    item.classList.remove("tab_content_item_active");
  });
};

const showTabContent = (i = 0) => {
  tabsContent[i].style.display = "block";
  tabs[i].classList.add("tab_content_item_active");
};

hideTabContent();
showTabContent();

const autoSlider = setInterval(() => {
  currentTab++;
  if (currentTab >= tabsContent.length) {
    currentTab = 0;
  }
  hideTabContent();
  showTabContent(currentTab);
}, 3000);

tabsParent.addEventListener("click", (event) => {
  if (event.target.classList.contains("tab_content_item")) {
    tabs.forEach((item, i) => {
      if (event.target === item) {
        hideTabContent();
        currentTab = i;
        showTabContent(i);
      }
    });
  }
});

const openModalOnScroll = () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1) {
    openModal();
    window.removeEventListener("scroll", openModalOnScroll);
  }
};

window.addEventListener("scroll", openModalOnScroll);

setTimeout(() => {
  openModal();
}, 10000);

const somInput = document.querySelector("#som");
const usdInput = document.querySelector("#usd");
const eurInput = document.querySelector("#eur");

const USD_TO_SOM_RATE = 87.45;
const EUR_TO_SOM_RATE = 101.77;

const SOM_TO_USD_RATE = 1 / USD_TO_SOM_RATE;
const USD_TO_EUR_RATE = USD_TO_SOM_RATE / EUR_TO_SOM_RATE;
const EUR_TO_USD_RATE = 1 / USD_TO_EUR_RATE;

const convert = (element, target1, target2) => {
  const value = element.value;

  if (value === "" || isNaN(value)) {
    target1.value = "";
    target2.value = "";
    return;
  }

  const elementType = element.id;
  const amount = parseFloat(value);
  let result1 = 0;
  let result2 = 0;

  if (elementType === "som") {
    result1 = amount * SOM_TO_USD_RATE;

    result2 = amount * SOM_TO_USD_RATE * USD_TO_EUR_RATE;

    target1.value = result1.toFixed(2);
    target2.value = result2.toFixed(2);
  } else if (elementType === "usd") {
    result1 = amount * USD_TO_SOM_RATE;
    result2 = amount * USD_TO_EUR_RATE;

    target1.value = result1.toFixed(2);
    target2.value = result2.toFixed(2);
  } else if (elementType === "eur") {
    result1 = amount * EUR_TO_USD_RATE;

    result2 = amount * EUR_TO_SOM_RATE;

    target1.value = result2.toFixed(2);
    target2.value = result1.toFixed(2);
  }
};

somInput.addEventListener("input", () => {
  convert(somInput, usdInput, eurInput);
});

usdInput.addEventListener("input", () => {
  convert(usdInput, somInput, eurInput);
});

eurInput.addEventListener("input", () => {
  convert(eurInput, somInput, usdInput);
});

