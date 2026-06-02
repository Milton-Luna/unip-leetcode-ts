function myAtoi(s: string): number {
    const MIN = -(2 ** 31);
    const MAX = 2 ** 31 - 1;

    let i = 0;


    while (i < s.length && s[i] === " ") i++;


    let sign = 1;
    if (s[i] === "+" || s[i] === "-") {
        if (s[i] === "-") sign = -1;
        i++;
    }


    let result = 0;
    while (i < s.length && s[i] >= "0" && s[i] <= "9") {
        result = result * 10 + Number(s[i]);
        i++;


        if (result * sign <= MIN) return MIN;
        if (result * sign >= MAX) return MAX;
    }

    return result * sign;
}


console.log(myAtoi("42"));
console.log(myAtoi("   -042"));
console.log(myAtoi("1337c0d3"));
console.log(myAtoi("0-1"));
console.log(myAtoi("words and 987"));
console.log(myAtoi("-91283472332"));
