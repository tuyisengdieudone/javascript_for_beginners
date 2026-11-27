for (let row = 1; row <= 5; row++) {
    let stars = "";

    for (let star = 1; star <= 5; star++) {
        if (star <= row) {
            if (row <= 5) {
                stars += "*";
            }
        }
    }

    console.log(stars);
}