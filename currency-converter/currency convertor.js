let baseURL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies.json";

const dropdown = document.querySelectorAll(".dropdown select")
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")
const btn = document.querySelector("form button");

for(let select of dropdown){
    for (currcode in countryList){
        let newoption = document.createElement("option")
        newoption.innerText = currcode;
        newoption.value = currcode;
        select.append(newoption)
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target)
    })
}
let updateFlag = (element) => {
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
}
const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = "1";
      }

    const URL = `${baseURL}/${fromcurr.value.toLowercase()}/${tocurr.value.toLowercase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[tocurr.value.toLowercase()];

    let finalAmt = amtval*rate;
    msg.innerText = `${amtval}${fromcurr.value} = ${finalAmt}${tocurr.value}`;
}
btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
  });