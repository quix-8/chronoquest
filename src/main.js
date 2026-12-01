
import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
<div class="dashboard">

  <aside class="sidebar">
    <div class="brand">
      <span class="brand-icon">⌛</span>
      <span>Chronos<span class="red">Quest</span></span>
    </div>

    <nav class="navigation">
      <button class="nav-item active" data-page="Главная">⌂ Главная</button>
      <button class="nav-item" data-page="Chronos">◷ Chronos</button>
      <button class="nav-item" data-page="Тесты">☑ Тесты</button>
      <button class="nav-item" data-page="Квесты">⚑ Квесты</button>
      <button class="nav-item" data-page="Заучивание">♧ Заучивание</button>
      <button class="nav-item" data-page="История">▤ История</button>
      <button class="nav-item" data-page="Прогресс">▥ Прогресс</button>
    </nav>

    <div class="sidebar-progress">
      <span>✦ Твой прогресс</span>
      <strong>78%</strong>
      <div class="progress-track"><div></div></div>
    </div>
  </aside>

  <main class="main-content">

    <header class="topbar">
      <input class="search" placeholder="⌕  Поиск по истории..." />
      <div class="profile">В</div>
    </header>

    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">ТВОЁ ПУТЕШЕСТВИЕ ВО ВРЕМЕНИ</p>
        <h1>Chronos<span class="red">Quest</span></h1>
        <p>Учись. Играй. Сдавай на высший балл.</p>
        <p class="hero-description">
          Интерактивная платформа<br>
          для подготовки к ОГЭ и ЕГЭ по истории
        </p>
        <button class="primary-btn" data-page="История">
          Начать обучение →
        </button>
      </div>
      <div class="hero-decoration">🏛️</div>
    </section>

    <section class="welcome-row">
      <div>
        <h2>Привет, Вика!</h2>
        <p>Продолжай изучение истории ♡</p>
      </div>
      <div class="current-module">
        <span>ТЕКУЩИЙ МОДУЛЬ</span>
        <h3>Эпоха Петра I</h3>
        <button data-page="История">Продолжить →</button>
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <h2>Быстрый доступ</h2>
        <span>Все разделы →</span>
      </div>

      <div class="quick-grid">
        <button class="quick-card" data-page="Chronos">
          <span>🏛️</span><strong>Chronos</strong><small>Таймлайн</small>
        </button>
        <button class="quick-card" data-page="Тесты">
          <span>☑</span><strong>Тесты</strong><small>ОГЭ / ЕГЭ</small>
        </button>
        <button class="quick-card" data-page="Квесты">
          <span>🎮</span><strong>Квесты</strong><small>История в игре</small>
        </button>
        <button class="quick-card" data-page="Заучивание">
          <span>📚</span><strong>Заучивание</strong><small>Повторить важное</small>
        </button>
      </div>
    </section>

    <div class="content-grid">

      <section class="panel timeline">
        <div class="section-heading">
          <div>
            <h2>⌛ Chronos</h2>
            <p>Путешествие по эпохам истории</p>
          </div>
          <button data-page="Chronos">Открыть таймлайн →</button>
        </div>

        <div class="era-list">
          <button data-page="Chronos">
            <span>🏛️</span>
            <strong>Древний мир</strong>
            <small>до V века</small>
          </button>
          <button data-page="Chronos">
            <span>🏰</span>
            <strong>Средневековье</strong>
            <small>V–XV века</small>
          </button>
          <button data-page="Chronos">
            <span>⛵</span>
            <strong>Новое время</strong>
            <small>XVI–XIX века</small>
          </button>
        </div>
      </section>

      <section class="panel test-panel">
        <div class="section-heading">
          <div>
            <h2>☑ Тесты</h2>
            <p>Проверь свои знания</p>
          </div>
          <button data-page="Тесты">Все тесты →</button>
        </div>

        <h3>Какое событие произошло в 1721 году?</h3>

        <div class="answers">
          <button class="answer">Провозглашение Российской империи</button>
          <button class="answer">Северная война</button>
          <button class="answer">Учреждение Сената</button>
          <button class="answer">Петровские реформы</button>
        </div>

        <p class="answer-result"></p>
        <button class="primary-btn" data-page="Тесты">Начать тест →</button>
      </section>

    </div>

    <footer>
      <span>⌛ ChronosQuest</span>
      <span>История становится приключением.</span>
    </footer>

  </main>
</div>

<div class="toast" id="toast"></div>
`

// Навигация
document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => {
    const page = button.dataset.page

    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === page)
    })

    if (page !== 'Главная') {
      document.querySelector('.hero-text h1').textContent = page
      document.querySelector('.hero-text .hero-description').textContent =
        'Раздел ChronosQuest. Скоро здесь появится полноценное обучение.'
      showToast('Раздел «' + page + '» выбран')
    } else {
      location.reload()
    }
  })
})

// Ответ на вопрос дня
const answers = document.querySelectorAll('.answer')
const result = document.querySelector('.answer-result')

answers.forEach((answer, index) => {
  answer.addEventListener('click', () => {
    answers.forEach(item => item.classList.remove('correct', 'wrong'))

    if (index === 0) {
      answer.classList.add('correct')
      result.textContent = '✓ Верно! Российская империя провозглашена в 1721 году.'
    } else {
      answer.classList.add('wrong')
      result.textContent = '✕ Пока неверно. Правильный ответ — провозглашение Российской империи.'
    }
  })
})

function showToast(message) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 2200)
}

