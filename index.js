// Pangram
// Given a word or sentence and a string of lowercase letters, determine if the word or sentence uses all the letters from the given set at least once and no other letters.

// Ignore non-alphabetical characters in the word or sentence.
// Ignore letter casing in the word or sentence.

function isPangram(sentence, letters) {
  // console.log(sentence, letters)
  // word uses all letters
  const sentSet = new Set();
  const letSet = new Set();
  // sanitise
  const regex = /[a-z]/;
  letters
    .toLowerCase()
    .split('')
    .forEach((x) => {
      if (regex.test(x)) {
        letSet.add(x);
      }
    });
  sentence
    .toLowerCase()
    .split('')
    .forEach((x) => {
      if (regex.test(x)) {
        sentSet.add(x);
      }
    });
  console.log(sentSet);
  console.log(letSet);

  // compare sets....

  // return sentence;
}
