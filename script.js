const userInput = document.getElementById('text-input');
const checkButton = document.getElementById('check-btn');
const resultDiv = document.getElementById('result');


//Check if the input is a palindrome
function checkPalindrome(input) {
    const originalInput = input;

    if (input === '') { 
        alert('Please input a value');
        return; 
    }

    //Remove non-alphanumeric characters and convert to lowercase
    const lowerCaseInput = input.replace(/[^a-zA-Z0-9]/gi, '').toLowerCase();

    //check if palindrome by splitting, reversing, and comparing
    let resultMsg = `${originalInput} ${lowerCaseInput === lowerCaseInput.split('').reverse().join('') ? 'is a palindrome' : 'is not a palindrome'}`;

    //Update result div - combines the clearing and showing in one step
    resultDiv.innerHTML = `<p>${resultMsg}</p>`;
    resultDiv.classList.remove('--hidden');
};


//Event listener for the check button
checkButton.addEventListener('click', () => {
    checkPalindrome(userInput.value);
    userInput.value = '';
});

