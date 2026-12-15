
export function checkCode(a, b, s) {
    const characters = s.split('');

    const isValidLength = s.length === a + b + 1;
    const isValidCode = characters.every((char, index) => {
        if (index === a) {
            return char === '-';
        }

        return char >= '0' && char <= '9';
    });

    return isValidLength && isValidCode ? 'Yes' : 'No';
}
