class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const stack = [];
        const res = temperatures.map(() => 0);

        for(let i = 0; i < temperatures.length; i++) {
            while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
                const j = stack.pop();
                res[j] = i - j
            }

            stack.push(i)
        }

        return res;
    }
}
