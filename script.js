document.addEventListener('DOMContentLoaded', function() {
    const includeNumbers = document.getElementById('includeNumbers');
    const includeLowercase = document.getElementById('includeLowercase');
    const includeUppercase = document.getElementById('includeUppercase');
    const includeSymbols = document.getElementById('includeSymbols');
    const passwordLength = document.getElementById('passwordLength');
    const lengthValue = document.getElementById('lengthValue');
    const generatedPassword = document.getElementById('generatedPassword');
    const copyButton = document.getElementById('copyButton');
    const copyFeedback = document.getElementById('copyFeedback');
    const warningMessage = document.getElementById('warningMessage');

    const characters = {
        numbers: '0123456789',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    function generatePassword() {
        const length = parseInt(passwordLength.value);
        let availableChars = '';
        let hasAtLeastOneType = false;

        if (includeNumbers.checked) {
            availableChars += characters.numbers;
            hasAtLeastOneType = true;
        }
        if (includeLowercase.checked) {
            availableChars += characters.lowercase;
            hasAtLeastOneType = true;
        }
        if (includeUppercase.checked) {
            availableChars += characters.uppercase;
            hasAtLeastOneType = true;
        }
        if (includeSymbols.checked) {
            availableChars += characters.symbols;
            hasAtLeastOneType = true;
        }

        if (!hasAtLeastOneType) {
            warningMessage.textContent = '⚠️ 最低1つの文字種を選択してください';
            warningMessage.classList.add('show');
            generatedPassword.value = '';
            return;
        }

        warningMessage.classList.remove('show');

        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * availableChars.length);
            password += availableChars[randomIndex];
        }

        generatedPassword.value = password;
    }

    function updateLengthDisplay() {
        lengthValue.textContent = passwordLength.value;
    }

    function showCopyFeedback(message, isSuccess = true) {
        copyFeedback.textContent = message;
        copyFeedback.className = `feedback ${isSuccess ? 'success' : 'error'} show`;
        
        setTimeout(() => {
            copyFeedback.classList.remove('show');
        }, 2000);
    }

    async function copyToClipboard() {
        const password = generatedPassword.value;
        
        if (!password) {
            showCopyFeedback('コピーするパスワードがありません', false);
            return;
        }

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(password);
                showCopyFeedback('✅ パスワードをコピーしました！');
            } else {
                generatedPassword.select();
                generatedPassword.setSelectionRange(0, 99999);
                document.execCommand('copy');
                generatedPassword.blur();
                showCopyFeedback('✅ パスワードをコピーしました！');
            }
        } catch (err) {
            console.error('コピーに失敗しました:', err);
            showCopyFeedback('❌ コピーに失敗しました', false);
        }
    }

    includeNumbers.addEventListener('change', generatePassword);
    includeLowercase.addEventListener('change', generatePassword);
    includeUppercase.addEventListener('change', generatePassword);
    includeSymbols.addEventListener('change', generatePassword);
    
    passwordLength.addEventListener('input', function() {
        updateLengthDisplay();
        generatePassword();
    });

    copyButton.addEventListener('click', copyToClipboard);

    generatedPassword.addEventListener('click', function() {
        this.select();
    });

    updateLengthDisplay();
    generatePassword();
});