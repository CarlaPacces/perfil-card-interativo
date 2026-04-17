const card = document.getElementById('card')
const heart = document.getElementById('heart')
const profileImage = document.getElementById('profile-image')
const nameElement = document.getElementById('name')


profileImage.addEventListener('dblclick', () => {
  card.classList.add('liked')
  heart.style.animation = 'pop 0.6s ease'

  setTimeout(() => {
    card.classList.remove('liked');
  }, 1500)
})

nameElement.addEventListener('click', () => {
  createConfetti()
})


document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault()
    const social = btn.getAttribute('data-social')

    const messages = {
      github: "Abrindo GitHub da Carla... 🚀",
      linkedin: "Conectando no LinkedIn... 👋",
      instagram: "Indo pro Instagram... 📸"
    }

    alert(messages[social] || "Redirecionando...")

    
  })
})


function createThemeToggle() {
  const toggleBtn = document.createElement('button')
  toggleBtn.classList.add('theme-toggle')
  toggleBtn.innerHTML = '🌙'
  document.body.appendChild(toggleBtn)

  let isDark = false;

  toggleBtn.addEventListener('click', () => {
    isDark = !isDark;

    if (isDark) {
      document.body.classList.add('dark-mode')
      toggleBtn.innerHTML = '☀️'
    } else {
      document.body.classList.remove('dark-mode')
      toggleBtn.innerHTML = '🌙'
    }
  });
}


function createConfetti() {
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement('div')
    confetti.style.position = 'fixed'
    confetti.style.left = Math.random() * 100 + 'vw'
    confetti.style.top = '-10px'
    confetti.style.fontSize = '20px'
    confetti.style.zIndex = '1000';
    confetti.style.pointerEvents = 'none'
    confetti.textContent = ['🎉', '✨', '💜', '🚀', '☕'][Math.floor(Math.random() * 5)]

    document.body.appendChild(confetti)

    const duration = Math.random() * 3 + 2
    confetti.animate([
      { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
      { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
    })

    setTimeout(() => confetti.remove(), duration * 1000 + 500)
  }
}


createThemeToggle()