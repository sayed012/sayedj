const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function(e){
  e.preventDefault(); // منع إعادة تحميل الصفحة

  const name = this.querySelector('input[type="text"]').value.trim();
  const email = this.querySelector('input[type="email"]').value.trim();
  const message = this.querySelector('textarea').value.trim();

  if(!name || !email || !message){
    alert("من فضلك اكمل كل البيانات.");
    return;
  }

  // تكوين نص الرسالة
  const text = `مرحباً، أنا ${name} (${email})\nرسالتك: ${message}`;
  const phone = "201012345678"; // رقم واتساب المطعم (بدل الرقم هذا برقمك)
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  // فتح واتساب في نافذة جديدة
  window.open(url, '_blank');
  
  // إعادة تعيين الفورم بعد الإرسال
  this.reset();
});