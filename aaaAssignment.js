// 1. Greeting fallback

function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = '';
// Act
const result = greet(name);
// Assert
expect(result).toBe("Guest");
});


//2.Boolean toggle


function toggle(value) {
return !value;
}

test('toggles boolean value', () => {
// Arrange
const input = true;
// Act
const result = toggle(input);
// Assert
expect(result).toBe(false);
});


// 3.Add item to array


function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4,5,6];
const item = 7;
// Act
const result = addItem(arr,item);
// Assert
expect(result).toEqual([1,2,3,4,5,6,7]);
});


// 4. Remove item from array


function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [1,2,3,4,5,6,7,8];
const item = 8;
// Act
const result = removeItem(arr,item);
// Assert
expect(result).toEqual([1,2,3,4,5,6,7]);
});


// 5. Check password length


function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "TetaAndy";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


// stage 3: Real QA Thinking(Create Your Own Tests)


function isValidPassword(password) {
return password.length >= 6;
}



//test 1 (Boundary)
test('returns true for passwords exactly 6 characters long ', () => {
// Arrange
const password = "TetaAn";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//test2 (Negative)
test('returns false for passwords shorter than 6 characters long', () => {
// Arrange
const password = 'Tet';
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);

});
//test3(Positive)
test('returns true for passwords greater than 6 characters long ', () => {
// Arrange
const password = "TetaAndy";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//test4(Edge)
test('returns false for passwords with empty string', () => {
//Arrange
const password = "";
//Act
const result = isValidPassword(password);
//Assert
expect(result).toBe(false);
});


//test5( Boundary)
test('returns true for passwords exactly 5 characters long ', () => {
// Arrange
const password = "TetaA";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});


function containsWord(sentence, word) {
return sentence.includes(word);
}

//test1(Positive)
test('returns true for word exists in sentence' , () => {
//Arrange
const sentence = "I love Javascript";
const word = "Javascript";
//Act
const result = containsWord(sentence, word);
//Assert
expect(result).toBe(true);
});


//test2(Negative)
test('returns false for word doesnot exist in sentence', () => {
//Arrange 
const sentence = "I love Javascript";
const word = "food";
//Act
const result = containsWord(sentence,word);
//Assert 
expect(result).toBe(false);
});

//test3(Boundary)
test('returns true when word is an empty string', () => {
// Arrange
const sentence = "I love Javascript";
const word = " ";
//Act 
const result = containsWord(sentence,word);
//Assert
expect(result).toBe(true);
});

//test4 (Edge)
test('returns false if word is capitalized', () =>{
// Arrange
const sentence = "I love javascript";
const word = "Javascript";
//Act 
const result = containsWord(sentence,word);
//Assert
expect(result).toBe(false);
});

//test5(Edge)
test('returns false when word is an Upppercase string', () =>{
// Arrange
const sentence = "I love Javascript";
const word = "JAVASCRIPT";
//Act 
const result = containsWord(sentence,word);
//Assert
expect(result).toBe(false);
});



function addItem(arr, item) {
arr.push(item);
return arr;
}

//test1(Positive)
test('add a string item to an array', () => {
//Arrange
const arr = ["apple", "banana"];
const item = "pineapple";
//Act
const result = addItem(arr, item);
//Assert
expect(result).toBe(["apple","banana", "pineapple"])
});

//test2(Positive)
test('add a integer item to an array', () => {
//Arrange
const arr = [1,2,3];
const item = 4;
//Act
const result = addItem(arr, item);
//Assert
expect(result).toBe([1,2,3,4])
});

//test3(Boundary)
test('add item to an empty array', () => {
//Arrange
const arr = [];
const item = 4;
//Act
const result = addItem(arr, item);
//Assert
expect(result).toBe([4])
});

//test4(EDge)
test('passing the array as the item being added', () => {
//Arrange
const arr =[2,3];
const item = [4];
//Act
const result = addItem(arr, item);
//Assert
expect(result).toBe([2,3,4]);
});

//test5(Negative)
test('addItem: throws an error when arr is a string instead of an array', () => {
  // 1. Arrange
  const arr = "I am not an array";
  const item = 1;
  // 2. Act
  const result = () => addItem(arr, item);
  // 3. Assert
  expect(result).toThrow(TypeError); 
});
