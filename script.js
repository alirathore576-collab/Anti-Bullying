let totalScore = 0;

function answer(points){

    totalScore += points;
}

function showResult(){

    let result = document.getElementById("result");

    if(totalScore > 5){

        result.innerHTML =
        "YOU ARE BEING BULLIED";

        result.className = "bullied";
    }

    else{

        result.innerHTML =
        "It may not be bullying";

        result.className = "safe";
    }
}

/* QR Code */

new QRCode(document.getElementById("qrcode"),{

    text:"https://your-app-link.com",

    width:180,

    height:180
});