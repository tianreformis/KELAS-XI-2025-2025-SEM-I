function countValue(){
    //const konstanta, nilainya tidak bisa berubah; dimanipulasi langsung.

    //DOM Document Object Model,
    const numberInput = document.getElementById("numberInput").value;
    //bisa berubah
    let message ="";
    let numberInputToInt = parseInt(numberInput);

    if (numberInputToInt >= 10){
        message = "Nilai lebih dari atau sama dengan 10";
    }
   
    else {
        message = "Nilai kurang dari 10";
    }
    document.getElementById("result").innerHTML = message;
}