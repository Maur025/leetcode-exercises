use std::collections::HashMap;

struct Solution {
    pub two_sum: Vec<i32>,
}

impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut number_map: HashMap<i32, i32> = HashMap::new();

        for i in 0..nums.len() {
            let complement = target - nums[i];

            if let Some(&value) = number_map.get(&complement) {
                return vec![value, i as i32];
            }

            number_map.insert(nums[i], i as i32);
        }

        vec![]
    }
}

fn main() {
    let res1 = Solution::two_sum(vec![2, 7, 11, 15], 9);
    println!("{:?}", res1);

    let res2 = Solution::two_sum(vec![3, 2, 4], 6);
    println!("{:?}", res2);

    let res3 = Solution::two_sum(vec![3, 3], 6);
    println!("{:?}", res3);

    let res4 = Solution::two_sum(vec![3, 4, 3], 6);
    println!("{:?}", res4);
}
