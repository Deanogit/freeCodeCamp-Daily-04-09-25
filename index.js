// Vowel Repeater
// Given a string, return a new version of the string where each vowel is duplicated one more time than the previous vowel you encountered. For instance, the first vowel in the sentence should remain unchanged. The second vowel should appear twice in a row. The third vowel should appear three times in a row, and so on.

// The letters a, e, i, o, and u, in either uppercase or lowercase, are considered vowels.
// The original vowel should keeps its case.
// Repeated vowels should be lowercase.
// All non-vowel characters should keep their original case.

function repeatVowels(str) {
  // console.log(str)
  let counter = 0;
  const result = [];
  const regex = /[aeiou]/i;
  const arr = str.split('');
  arr.forEach((x) => {
    result.push(x);
    if (regex.test(x)) {
      counter++;

      const extraCopies = counter - 1;
      for (let i = 0; i < extraCopies; i++) {
        result.push(x.toLowerCase());
      }

      //result.push(x)
    }
    console.log(x);
  });
  console.log(counter);
  console.log(result);
  return result.join('');
  //return str;
}
