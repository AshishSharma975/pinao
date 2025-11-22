// let pianoContainer = document.getElementsByClassName("piano-container");
// const base = "./piano/";
// window.onload = () => {
//   for (let index = 1; index <= 24; index++) {
//     let div = document.createElement("div");
//     div.classList.add("key", index <= 10 ? "black-key" : "white-key");
//     //For playing audio on click
//     const number = index <= 9 ? "0" + index : index;
//     div.addEventListener("click", () => {
//       new Audio(`${base}key${number}.mp3`).play();
//     });
//     pianoContainer[0].appendChild(div);
//   }
// };


let pianoContainer = document.getElementsByClassName("piano-container");
const base = "./piano/";

const START_AUDIO_NUMBER = 27; 

window.onload = () => {
  
    for (let index = 1; index <= 24; index++) {
        let div = document.createElement("div");
        
        div.classList.add("key", index <= 10 ? "black-key" : "white-key");

        const audioNumber = START_AUDIO_NUMBER + index;

        div.addEventListener("click", () => {
            new Audio(`${base}${audioNumber}.mp3`).play();
        });
        
        pianoContainer[0].appendChild(div);
    }
};