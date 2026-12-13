const button = document.getElementById("Click-on-me");


// function create an array holdes value from 0 to 100
function creatArray(){
// craet empty Array called num 
const num = [];

for(let i=0; i<=100;){
num.push(i);
i=i+1;
}
  return num;
}

//function sum the array values
function sumArray(num){
let sum = 0;

    for(let i=0 ;i< num.length ; i+=1){
        if(i% 2 == 0)
        sum = sum + num[i] ;
    }

 return sum;
}

// function hndle the button click in order first create an array then sum array
function handleClickButton(){


    const numbers= creatArray();
    const Total = sumArray(creatArray());

    console.log(numbers);
    console.log(Total);
}

// know add the eventlistener
button.addEventListener("click",handleClickButton);