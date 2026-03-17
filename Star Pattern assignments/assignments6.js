function printNumberPyramid(n) {

    

    // Pattern 1: Centered Pyramid
    for (let i = 1; i <= n; i++) {
        let line = "";

        // spaces
        for (let j = 1; j <= n - i; j++) {
            line += " ";
        }

        // numbers
        for (let k = 1; k <= (2 * i - 1); k++) {
            line += i;
        }

        console.log(line);
    }



    // Pattern 2: Simple Triangle
    for (let i = 1; i <= n; i++) {
        let line = "";

        for (let j = 1; j <= i; j++) {
            line += i;
        }

        console.log(line);
    }
}


printNumberPyramid(4);