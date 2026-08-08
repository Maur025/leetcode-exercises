// function twoSum(nums: number[], target: number): number[] {
// 	for (let i = 0; i < nums.length; i++) {
// 		for (let j = 0; j < nums.length; j++) {
// 			if (j === i) {
// 				continue;
// 			}
// 			const sum = nums[i] + nums[j];
// 			if (sum === target) {
// 				return [i, j];
// 			}
// 		}
// 	}
// 	return [];
// }

// optimized using map as cache, memory of all iterated
// a + b = target
// b = target - a
function twoSum(nums: number[], target: number): number[] {
	const numberMap = new Map<number, number>();

	for (let i = 0; i < nums.length; i++) {
		const complement = target - nums[i];

		if (numberMap.has(complement)) {
			return [numberMap.get(complement)!, i];
		}

		numberMap.set(nums[i], i);
	}

	return [];
}

const res = twoSum([2, 7, 11, 15], 9);
console.log(res);

const res2 = twoSum([3, 2, 4], 6);
console.log(res2);

const res3 = twoSum([3, 3], 6);
console.log(res3);

const res4 = twoSum([3, 4, 3], 6);
console.log(res4);
