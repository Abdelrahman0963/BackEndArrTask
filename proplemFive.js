export function replaceMinMax(arr) {
    let min = Math.min(...arr);
    let max = Math.max(...arr);

    let minIndex = arr.indexOf(min);
    let maxIndex = arr.indexOf(max);

    let temp = arr[minIndex];
    arr[minIndex] = arr[maxIndex];
    arr[maxIndex] = temp;

    return arr;
}

