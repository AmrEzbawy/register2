document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirmPassword');
    const errorMessage = document.getElementById('error-message');


    if (passwordInput.value !== confirmInput.value) {
        errorMessage.textContent = "كلمتا المرور غير متطابقتين مَطلقاً";
        errorMessage.style.display = "block";
        
        confirmInput.style.borderColor = "#f87171";
        confirmInput.parentElement.style.animation = "shake 0.4s ease";
        
        setTimeout(() => {
            confirmInput.parentElement.style.animation = "";
        }, 400);

    } else {
        errorMessage.style.display = "none";
        confirmInput.style.borderColor = "rgba(99, 102, 241, 0.4)";
        
        alert("🚀 تم إنشاء حسابك بنجاح! أهلاً بك في عالمنا.");
        document.getElementById('signupForm').reset();
    }
});


const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(6px); }
        75% { transform: translateX(-6px); }
    }
`;
document.head.appendChild(style);