function printPyramid(n) {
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
}


printPyramid(5);