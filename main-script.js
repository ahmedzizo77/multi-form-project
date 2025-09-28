//variables
const nextStepButton = document.getElementById("step-btn");
const sections = document.querySelectorAll(".form-container .steps");
const sectionNumbers = document.querySelectorAll("aside .number");
const goBackButton = document.getElementById("go-back");
const slider = document.getElementById("toggle-plan");
const priceSpan = document.querySelectorAll("label .price");
const extraPrice = document.querySelectorAll(".add-ons label span");
const summary = document.querySelector(".step-four .the-summary");
const theSummarySection = document.querySelector(".step-four");
const plans = document.querySelectorAll(
  '.box-container label input[name="plan"]'
);
const extraPlans = document.querySelectorAll(
  '.add-ons label input[name="addons"]'
);
let currentIndex = 0;
let selectedPlan = null;
let selectedPrice = 0;
let selectedExtraPlan = [];
//on click

//function to change sections
function updateStep() {
  sections.forEach((s) => s.classList.remove("active"));

  sectionNumbers.forEach((n) => n.classList.remove("active"));

  sections[currentIndex].classList.add("active");
  if (sectionNumbers[currentIndex]) {
    sectionNumbers[currentIndex].classList.add("active");
  }

  if (currentIndex === 0) {
    goBackButton.style.opacity = "0";
    goBackButton.style.pointerEvents = "none";
  } else {
    goBackButton.style.opacity = "1";
    goBackButton.style.pointerEvents = "auto";
  }

  if (currentIndex === sections.length - 2) {
    nextStepButton.textContent = "confirm";
  } else if (currentIndex === sections.length - 1) {
    nextStepButton.style.display = "none";
    goBackButton.style.display = "none";
  } else {
    nextStepButton.textContent = "Next Step";
    nextStepButton.style.display = "inline-block";
    goBackButton.style.display = "inline-block";
  }
}
//create function to check if the form input are filled
function checkValidation() {
  if (currentIndex <= 1) {
    let valid = true;
    const currentInputs = sections[currentIndex].querySelectorAll("input");
    currentInputs.forEach((input) => {
      if (!input.checkValidity()) {
        input.reportValidity();
        valid = false;
      }
    });
    return valid;
  }
  return true;
}
updateStep();
//next button click event
nextStepButton.addEventListener("click", () => {
  if (!checkValidation()) return;
  if (currentIndex < sections.length - 1) {
    currentIndex++;
    updateStep();
    if (currentIndex === sections.length - 2) {
      createSummary();
    }
  } else {
    // document.getElementById("form").submit();
    currentIndex = sections.length - 1;
    updateStep();
  }
});
//goBack button click event
goBackButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;

    updateStep();
  }
});
// create function to change fees from monthly to yearly
//make loop on spans take the data attribute and multiply by ten
function changeFees() {
  priceSpan.forEach((p) => {
    const base = parseInt(p.dataset.base, 10);
    if (slider.checked) {
      p.innerHTML = "";
      p.textContent = `$${base * 10}/y`;
    } else {
      p.innerHTML = "";
      p.textContent = `${base}/mo`;
    }
  });
  extraPrice.forEach((e) => {
    const extra = parseInt(e.dataset.extra, 10);
    if (slider.checked) {
      e.textContent = `$${extra * 10}/y`;
    } else {
      e.textContent = `${extra}/mo`;
    }
  });
  //     append the discount msg to the box and
  //     make sure that the msg added only once
  const labelInfo = document.querySelectorAll("label .info");
  if (slider.checked) {
    labelInfo.forEach((l) => {
      if (!l.querySelector(".discount-msg")) {
        const discountMessage = document.createElement("p");
        discountMessage.textContent = "2 months free";
        discountMessage.classList.add("discount-msg");
        l.appendChild(discountMessage);
      } else {
        const discountMessages = document.querySelectorAll(".discount-msg");
        discountMessages.forEach((msg) => msg.remove());
      }
    });
  }
}
//end the creation
slider.addEventListener("change", () => {
  changeFees();
  selectedPlan = null;
  selectedPrice = 0;
  selectedExtraPlan = [];
  plans.forEach((p) => (p.checked = false));
  extraPlans.forEach((e) => (e.checked = false));
});
// end change event

//start select plan

function saveValues() {
  plans.forEach((input) => {
    input.addEventListener("change", () => {
      if (!slider.checked) {
        selectedPlan = input.value;
        const spanPrice = input.closest("label").querySelector(".price");
        selectedPrice = parseInt(spanPrice.dataset.base);
      } else {
        selectedPlan = input.value;
        const spanPrice = input.closest("label").querySelector(".price");
        selectedPrice = parseInt(spanPrice.dataset.base * 10);
      }
    });
  });

  extraPlans.forEach((i) => {
    i.addEventListener("change", () => {
      if (!slider.checked) {
        const label = i.closest("label");
        const extraPlanSpan = label.querySelector(".extra");
        const extraPlanPrice = parseInt(extraPlanSpan.dataset.extra);
        if (i.checked) {
          if (!selectedExtraPlan.some((item) => item.name === i.value)) {
            selectedExtraPlan.push({
              name: i.value,
              price: extraPlanPrice,
            });
          }
        } else {
          selectedExtraPlan = selectedExtraPlan.filter(
            (item) => item.name !== i.value
          );
        }
      } else {
        const label = i.closest("label");
        const extraPlanSpan = label.querySelector(".extra");
        const extraPlanPrice = parseInt(extraPlanSpan.dataset.extra * 10);
        if (i.checked) {
          if (!selectedExtraPlan.some((item) => item.name === i.value)) {
            selectedExtraPlan.push({
              name: i.value,
              price: extraPlanPrice,
            });
          }
        } else {
          selectedExtraPlan = selectedExtraPlan.filter(
            (item) => item.name !== i.value
          );
        }
      }
    });
  });
}
//function
function createSummary() {
  summary.innerHTML = "";
  const oldTotal = theSummarySection.querySelector(".total");
  if (oldTotal) oldTotal.remove();
  //create the div element in the dom
  const summaryDiv = document.createElement("div");
  summaryDiv.classList.add("summary");
  const masterPlan = document.createElement("p");
  masterPlan.textContent = `${selectedPlan} `;
  const textSpan = document.createElement("span");
  textSpan.textContent = `$${selectedPrice}`;
  masterPlan.appendChild(textSpan);
  const extraDiv = document.createElement("div");
  extraDiv.classList.add("extra-summary");
  selectedExtraPlan.forEach((e) => {
    const text = document.createElement("p");
    text.textContent = `${e.name}`;
    const span = document.createElement("span");
    span.textContent = `$${e.price}`;
    text.appendChild(span);
    extraDiv.appendChild(text);
  });
  summaryDiv.append(masterPlan);
  summary.append(summaryDiv, extraDiv);
  //create total amount
  const total = document.createElement("p");
  total.classList.add("total");
  if (slider.checked) {
    total.innerHTML = "";
    total.textContent = "total(per year)";
  } else {
    total.innerHTML = "";
    total.textContent = "total(per month)";
  }
  const totalPriceSpan = document.createElement("span");
  const totalPrice =
    selectedPrice + selectedExtraPlan.reduce((sum, e) => sum + e.price, 0);
  if (slider.checked) {
    totalPriceSpan.innerHTML = "";
    totalPriceSpan.textContent = `$${totalPrice}/ y`;
  } else {
    totalPriceSpan.innerHTML = "";
    totalPriceSpan.textContent = `$${totalPrice}/ m`;
  }

  total.appendChild(totalPriceSpan);
  theSummarySection.appendChild(total);
}
//call the the saveValues function when the dom loaded
document.addEventListener("DOMContentLoaded", () => {
  saveValues();
});
