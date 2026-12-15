export function frontEnd(arr) {
    let result = [];

    while (arr.length > 0) {
        result.push(arr.shift());

        if (arr.length > 0) {
            result.push(arr.pop());
        }
    }

    return result;
}