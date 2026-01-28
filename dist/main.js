"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1-masala
function upperCaseKeys(obj) {
    const result = {};
    for (const key in obj) {
        result[key.toUpperCase()] = obj[key];
    }
    return result;
}
const data = { name: "Ali", age: 25, country: "Uzbekistan" };
console.log(upperCaseKeys(data));
// 2-masala
function fizzBuzz(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) {
            result.push("FizzBuzz");
        }
        else if (i % 3 === 0) {
            result.push("Fizz");
        }
        else if (i % 5 === 0) {
            result.push("Buzz");
        }
        else {
            result.push(i.toString());
        }
    }
    return result;
}
console.log(fizzBuzz(15));
// 3-masala
function getPermutations(str) {
    if (str.length <= 1) {
        return [str];
    }
    const result = [];
    for (let i = 0; i < str.length; i++) {
        const currentChar = str[i];
        const remaining = str.slice(0, i) + str.slice(i + 1);
        const permutations = getPermutations(remaining);
        for (const perm of permutations) {
            result.push(currentChar + perm);
        }
    }
    return result;
}
console.log(getPermutations("abc"));
// 4-masala
function jsonDiff(obj1, obj2) {
    const diff = {
        added: {},
        removed: {},
        updated: {}
    };
    // Removed & Updated
    for (const key in obj1) {
        if (!(key in obj2)) {
            diff.removed[key] = obj1[key];
        }
        else if (obj1[key] !== obj2[key]) {
            diff.updated[key] = {
                old: obj1[key],
                new: obj2[key]
            };
        }
    }
    // Added
    for (const key in obj2) {
        if (!(key in obj1)) {
            diff.added[key] = obj2[key];
        }
    }
    return diff;
}
const oldData = { name: "Ali", age: 25, city: "Toshkent" };
const newData = { name: "Ali", age: 26, country: "Uzbekistan" };
console.log(jsonDiff(oldData, newData));
// 5-masala
function sortIPs(ips) {
    return ips.sort((a, b) => {
        const aParts = a.split(".").map(x => Number(x.trim()));
        const bParts = b.split(".").map(x => Number(x.trim()));
        for (let i = 0; i < 4; i++) {
            const aNum = aParts[i] ?? 0;
            const bNum = bParts[i] ?? 0;
            if (aNum !== bNum) {
                return aNum - bNum;
            }
        }
        return 0;
    });
}
console.log(sortIPs(["192.168.1.1", "10.0.0.1", "172.16.0.1", "192.168.0. 1"]));
// 6-masala
function compressString(str) {
    if (str.length === 0)
        return "";
    let result = "";
    let count = 1;
    for (let i = 1; i <= str.length; i++) {
        const current = str.charAt(i);
        const prev = str.charAt(i - 1);
        if (current === prev) {
            count++;
        }
        else {
            result += prev + count;
            count = 1;
        }
    }
    return result;
}
console.log(compressString("aaabbcddd")); // a3b2c1d3
console.log(compressString("hhhello")); // h3e1l2o1
console.log(compressString("abcd")); // a1b1c1d1
// 7-masala
function isValidSudoku(board) {
    const isValidGroup = (nums) => {
        const set = new Set();
        for (const num of nums) {
            if (num === 0)
                continue;
            if (num < 1 || num > 9 || set.has(num))
                return false;
            set.add(num);
        }
        return true;
    };
    // Rows
    for (let i = 0; i < 9; i++) {
        const row = board[i] ?? [];
        if (!isValidGroup(row))
            return false;
    }
    // Columns
    for (let col = 0; col < 9; col++) {
        const column = [];
        for (let row = 0; row < 9; row++) {
            column.push(board[row]?.[col] ?? 0);
        }
        if (!isValidGroup(column))
            return false;
    }
    // 3x3 boxes
    for (let row = 0; row < 9; row += 3) {
        for (let col = 0; col < 9; col += 3) {
            const box = [];
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    box.push(board[row + i]?.[col + j] ?? 0);
                }
            }
            if (!isValidGroup(box))
                return false;
        }
    }
    return true;
}
const board = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
];
console.log(isValidSudoku(board));
// 8-masala
function groupAnagrams(words) {
    const map = new Map();
    for (const word of words) {
        const key = word.split("").sort().join("");
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key)?.push(word);
    }
    return Array.from(map.values());
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
//# sourceMappingURL=main.js.map