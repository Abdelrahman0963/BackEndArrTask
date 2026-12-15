
export function reverseBeforeZeros(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            let left = 0;
            let right = i - 1;

            while (left < right) {
                [arr[left], arr[right]] = [arr[right], arr[left]];

                left++;
                right--;
            }
        }
    }

    return arr;
}
