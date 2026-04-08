function findLargest() {
    const input=document.getElementById("numbers").value;
    const resultDiv=document.getElementById("result");
    if(!input){
        resultDiv.innerHTML="Please enter a number:";
        return;
    }
    const numbers=input.splid(",").map(num=>Number(num.trim()));
    if(numbers.some(isNaN)){
        resultDiv.innerHTML="Invalid Input!Use only number";
        return;
    }
const largest=Math.max(...no);
resultDiv.innerHTML=`Largest no:${largest}`;
}