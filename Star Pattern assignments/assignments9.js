function printHourglass(n) {
    
    for (let i = n; i >= 1; i--) {
        let row = "";

        for (let s = 0; s < n - i; s++) {
            row += " ";
        }

        for (let j = 0; j < i; j++) {
            row += "* ";
        }

        console.log(row);
    }

    
    for (let i = 2; i <= n; i++) {
        let row = "";

        for (let s = 0; s < n - i; s++) {
            row += " ";
        }

       
        for (let j = 0; j < i; j++) {
            row += "* ";
        }

        console.log(row);
    }
}


printHourglass(4);