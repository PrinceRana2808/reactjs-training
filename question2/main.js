function printArrayWithDelay1(arr) {
    const output = document.getElementById('output');
    arr.forEach((element, index) => {
        setTimeout(() => {
            console.log(element);
            output.innerHTML += `<div>${element}</div>`;
        }, index * 3000); 
    });
}

const myArray = [1, 2, 3, 4, 5];
printArrayWithDelay1(myArray);