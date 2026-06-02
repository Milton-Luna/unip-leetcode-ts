function lengthOfLongestSubstring(s: string): number {
    const lastSeen = new Map<string, number>();
    let max = 0;
    let left = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];

        if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
            left = lastSeen.get(char)! + 1;
        }

        lastSeen.set(char, right);
        max = Math.max(max, right - left + 1);
    }

    return max;
}


console.log(lengthOfLongestSubstring("abcabcbb"));
console.log(lengthOfLongestSubstring("bbbbb"));
console.log(lengthOfLongestSubstring("pwwkew"));
