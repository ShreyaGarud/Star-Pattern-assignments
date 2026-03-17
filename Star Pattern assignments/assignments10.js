function printZigZag(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n; j++) {
            if (
                j === 0 ||                    
                j === n - 1 ||                
                (i === j && i <= n / 2) ||   
                (i + j === n - 1 && i <= n / 2) 
            ) {
                row += "* ";
            } else {
                row += "  ";
            }
        }

        console.log(row);
    }
}


printZigZag(5);