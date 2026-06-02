function reverse(x: number): number {
    const MIN = -(2 ** 31);
    const MAX = 2 ** 31 - 1;

    const sign = x < 0 ? -1 : 1;
    const reversed = parseInt(Math.abs(x).toString().split("").reverse().join(""), 10) * sign;

    return reversed < MIN || reversed > MAX ? 0 : reversed;
}


console.log(reverse(123));
console.log(reverse(-123));
console.log(reverse(120));
console.log(reverse(1534236469));
