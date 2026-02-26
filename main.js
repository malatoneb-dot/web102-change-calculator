function changeCalc(cost, paid) {

  let costInput = Number(cost);
  let paidInput = Number(paid);

  if (Number.isNaN(costInput) || Number.isNaN(paidInput)) {
    return { error: "Enter numerical values." };
  }

  if (paidInput < costInput) {
    return { error: "Paid amount invalid." };
  }

  let cents = Math.round((paidInput - costInput) * 100);

  const centDollars = (cents / 100).toFixed(2);

  let dollars = Math.floor(cents / 100);
  cents = cents % 100;

  let quarters = Math.floor(cents / 25);
  cents = cents % 25;

  let dimes = Math.floor(cents / 10);
  cents = cents % 10;

  let nickels = Math.floor(cents / 5);
  cents = cents % 5;

  let pennies = Math.floor(cents / 1);

  return {
    centDollars,
    dollars,
    quarters,
    dimes,
    nickels,
    pennies
  };
}


/* TYPEWRITER EFFECT */
function typeWriter(text, element, speed = 20) {
  element.textContent = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}


function handleClickEvent() {

  let costInput = document.getElementById("cost");
  let paidInput = document.getElementById("paid");
  let output = document.getElementById("output");

  if (costInput.value.trim() === "" || paidInput.value.trim() === "") {
    typeWriter("Enter both Cost & Paid values.", output);
    return;
  }

  let result = changeCalc(costInput.value, paidInput.value);

  if (result.error) {
    typeWriter(result.error, output);
    return;
  }

  const receiptText =
`CALCULATING CHANGE...

CHANGE: $${result.centDollars}

DOLLARS: ${result.dollars}
QUARTERS: ${result.quarters}
DIMES: ${result.dimes}
NICKELS: ${result.nickels}
PENNIES: ${result.pennies}

THANK YOU!`;

  typeWriter(receiptText, output);
}


document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("calculate-button");
  button.addEventListener("click", handleClickEvent);
});
