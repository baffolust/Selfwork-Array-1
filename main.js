function sortArrayDecr(numbers){

    let copy = numbers.map((number)=>number)
    copy.sort((a,b)=>b-a);
    console.log(copy);
    return copy;

}

function sortArrayCresc(numbers){

    let copy = numbers.map((number)=>number)
    copy.sort((a,b)=>a-b);
    console.log(copy);
    return copy;

}

let array = [1, 10, 23, 3, 6, -1, 5];
console.log(array);

sortArrayDecr(array);
sortArrayCresc(array);


