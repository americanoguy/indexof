
function tekrarli(soz, herf) {
    if (soz.indexOf(herf) == soz.lastIndexOf(herf)) {
        console.log(false);
    } else {
        console.log(true);
    }
}

tekrarli(prompt("soz"),"a")