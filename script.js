const contactButton = document.getElementById('contact');
const emailParagraph = document.getElementById('email');

contactButton.addEventListener('click', () => {
    if (emailParagraph.style.display === 'none' || emailParagraph.style.display === '') {
        emailParagraph.style.display = 'block';
    } else {
        emailParagraph.style.display = 'none';
    }
});