
function tekrarli(soz, herf) {
    if (soz.indexOf(herf) !== soz.lastIndexOf(herf)) {
        console.log(true);
    } else {
        console.log(false);
    }
}

tekrarli(prompt(soz),"a")