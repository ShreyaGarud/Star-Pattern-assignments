function printDiamond(n) {
    // Upper part (pyramid)
    for (let i = 1; i <= n; i++) {
        let line = "";

        // spaces
        for (let j = 1; j <= n - i; j++) {
            line += " ";
        }

        // stars
        for (let k = 1; k <= i; k++) {
            line += "* ";
        }

        console.log(line);
    }

    // Lower part (inverted pyramid)
    for (let i = n - 1; i >= 1; i--) {
        let line = "";

        // spaces
        for (let j = 1; j <= n - i; j++) {
            line += " ";
        }

        // stars
        for (let k = 1; k <= i; k++) {
            line += "* ";
        }

        console.log(line);
    }
}


printDiamond(5);