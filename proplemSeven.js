export function lowestNumber(arr) {
    let min = arr[0];
    let position = 1;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
            position = i + 1;
        }
    }

    return `${min} ${position}`;
}