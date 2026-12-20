    var a = document.querySelectorAll(".drum").length;
    for (var i = 0; i < a; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function () {
        var a = this.innerHTML;
        makeSound(a);
        buttonAnimation(a);
    });
    }
    document.addEventListener("keydown", function (event) {
    makeSound(event.key);
    buttonAnimation(event.key);
    });

    function makeSound(key) {
    switch (key) {
        case "w":
        var tom1 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/tom-1.mp3");
        tom1.play();
        break;
        case "a":
        var tom2 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/tom-2.mp3");
        tom2.play();
        break;

        case "s":
        var tom3 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/tom-3.mp3");
        tom3.play();
        break;

        case "d":
        var tom4 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/tom-4.mp3");
        tom4.play();
        break;

        case "j":
        var crash = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/kick-bass.mp3");
        crash.play();
        break;
        case "k":
        var kick = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/crash.mp3");
        kick.play();
        break;

        case "l":
        var snare = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/snare.mp3");
        snare.play();
        break;

        default:
        console.log(a);
    }
    }
    function buttonAnimation(current){
        var e = document.querySelector("." + current);
        e.classList.add("pressed");
        setTimeout(function(){
            e.classList.remove("pressed");
        }, 100);

    }

// var a = document.querySelectorAll(".drum").length;
// for(var i=0; i<a ;i++){
//     document.querySelectorAll(".drum")[i].addEventListener("click", function(){
//     var a = this.innerHTML;
//     switch(a){
//         case "w":
//             var tom1 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-1.mp3");
//             tom1.play();
//             break;
//         case "a":
//             var tom2 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-2.mp3");
//             tom2.play();
//             break;

//         case "s":
//             var tom3 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-3.mp3");
//             tom3.play();
//             break;

//         case "d":
//             var tom4 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-4.mp3");
//             tom4.play();
//             break;

//         case "j":
//             var crash = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/kick-bass.mp3");
//             crash.play();
//             break;
//         case "k":
//             var kick = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/crash.mp3");
//             kick.play();
//             break;

//         case "l":
//             var snare = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/snare.mp3");
//             snare.play();
//             break;

//         default:console.log(a);
//     }
//     });
// }
// document.addEventListener("keypress", key);

// function key(event){
//     var k = event.key;
//         switch (k) {
//         case "w":
//             var tom1 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-1.mp3");
//             tom1.play();
//             break;
//         case "a":
//             var tom2 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-2.mp3");
//             tom2.play();
//             break;

//         case "s":
//             var tom3 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-3.mp3");
//             tom3.play();
//             break;

//         case "d":
//             var tom4 = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/tom-4.mp3");
//             tom4.play();
//             break;

//         case "j":
//             var crash = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/kick-bass.mp3");
//             crash.play();
//             break;
//         case "k":
//             var kick = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/crash.mp3");
//             kick.play();
//             break;

//         case "l":
//             var snare = new Audio("https://raw.githubusercontent.com/UtkarshShukla-dev01/Drum-kit/main/sounds/snare.mp3");
//             snare.play();
//             break;

//         default:
//             console.log(a);
//         }

// }
