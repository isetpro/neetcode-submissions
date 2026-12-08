class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const pairs = {
            "}": "{",
            "]": "[",
            ")": "(",
        };

        const stack = [];
        for (let c of s) {
            if (stack.length > 0 && pairs[c] && pairs[c] === stack.at(-1)) {
                stack.pop();
            } else {
                stack.push(c);
            }
        }

        return stack.length === 0;
    }
}
