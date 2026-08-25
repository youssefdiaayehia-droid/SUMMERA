/* ============================================
   REGISTER PAGE LOGIC
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    if (!registerForm) {
        console.error("خطأ: لم يتم العثور على id='registerForm' في ملف الـ HTML!");
        return;
    }

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. قراءة القيم من العناصر
        const nameInput = document.getElementById('reg-name');
        const emailInput = document.getElementById('reg-email');
        const passwordInput = document.getElementById('reg-password');
        const confirmPasswordInput = document.getElementById('reg-confirm-password');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput ? confirmPasswordInput.value : '';

        // 2. التحقق من تطابق كلمتي المرور
        if (password !== confirmPassword) {
            alert('كلمتا المرور غير متطابقتين!');
            return;
        }

        // 3. جلب المستخدمين المسجلين سابقاً
        let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

        // 4. التأكد من عدم تكرار الحساب
        const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (userExists) {
            alert('هذا البريد الإلكتروني مسجل بالفعل! يرجى تسجيل الدخول.');
            window.location.href = 'login.html';
            return;
        }

        // 5. إضافة المستخدم الجديد وحفظه
        users.push({ name, email, password });
        localStorage.setItem('registeredUsers', JSON.stringify(users));

        // 6. تسجيل الدخول التلقائي وتحويله لصفحة البروفايل فوراً
        localStorage.setItem('loggedInUser', JSON.stringify({ name, email }));

        alert('تم إنشاء الحساب بنجاح!');
        window.location.href = 'profile.html';
    });
});