// const BASE_URL ="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
const fromSelect=document.querySelectorAll(".fromcurrency ,.tocurrency ");
const defaultFrom="USD";
const defaultTo="INR";
const btn=document.querySelector(".Exchange");
const from=document.querySelector(".fromcurrency");
const to=document.querySelector(".tocurrency");


for(let select of fromSelect){
    for(let currCode in countryList){
        let newopt=document.createElement("option");
        newopt.innerText=currCode;
        newopt.value=currCode;

         if ((select.classList.contains("fromcurrency") && currCode === defaultFrom) ||
            (select.classList.contains("tocurrency") && currCode === defaultTo)) {
            newopt.selected = true;
        }
        select.append(newopt);

        select.addEventListener("change",(evt)=>{
            updateFlag(evt.target);
        })
    }
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newsource=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.previousElementSibling.previousElementSibling;
    img.src=newsource;
}


btn.addEventListener("click",async(evt)=>{
    let amount=document.querySelector(".container input");
    let amtVal=amount.value;

    if(amtVal===""||amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    const fromCurr = from.value.toLowerCase();
    const toCurr = to.value.toLowerCase();

     const URL = `https://api.frankfurter.app/latest?amount=${amtVal}&from=${from.value}&to=${to.value}`;

    try {
    const response = await fetch(URL);
    const data = await response.json();
    const finalAmount = data.rates[to.value];
    document.querySelector(".msg").innerText = `${amtVal} ${from.value} = ${finalAmount.toFixed(2)} ${to.value}`;
} catch (error) {
    console.log("Error fetching exchange rate:", error);
}
})