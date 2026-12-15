export function smallestPair(arr) {
    let min = Infinity;

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let result = arr[i] + arr[j] + j - i;

            if (result < min) {
                min = result;
            }
        }
    }

    return min;
}