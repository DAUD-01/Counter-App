let count = 0;
const totalCount = document.getElementById("Num")

const Clicked = () => {
    count++;
    totalCount.innerText = count;
}

let savePara  = document.getElementById("save-par"); 

const Saved = () => {
    let entries =  count + " -  ";
    savePara.textContent += entries;
    count = 0;
    totalCount.innerText = 0;
}

