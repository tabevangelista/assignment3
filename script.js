//File Reader// 
const input = document.getElementById("input");
const vowels = document.getElementById("numVowels");
const consonants = document.getElementById("numConsonants");
const err = document.getElementById("error");

input.addEventListener('change', fileRead);

function fileRead() {
    const file = input.files[0];
    if (!file) {
        return;
    }
    if (file.type !== "text/plain") {
        err.textContent = "Please upload a text file.";
        return;
        }

        const reader = new FileReader();
        reader.onload = function(rFile) {
            const text = rFile.target.result;
            const vowelChk = text.match(/[aeiou]/gi);
            const cstChk = text.match(/[bcdfghjklmnpqrstvwxyz]/gi);
            let numV = vowelChk ? vowelChk.length : 0;
            let numC = cstChk ? cstChk.length : 0;

            vowels.textContent = numV; 
            consonants.textContent = numC;
        };
        reader.readAsText(file);
    }

//BMI Calculator//
const weight = document.getElementById("weight");
const hFeet = document.getElementById("feet");
const hInches = document.getElementById("inches");
const btn2 = document.getElementById("btn2");
const rslt = document.getElementById("bmi");

btn2.addEventListener('click', calcBMI);

function calcBMI() {
    let numWeight = parseInt(weight.value);

    //converts feet to inches//
    let feet = parseInt(hFeet.value) * 12;
    let inches = parseInt(hInches.value);
    let hSquared = ((feet + inches) ** 2);

    let bMical = (numWeight / hSquared) * 703; 
    rslt.textContent = bMical;



}