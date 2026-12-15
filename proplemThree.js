export function countElements(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr.includes(arr[i] + 1)) {
            count++;
        }
    }

    return count;
}