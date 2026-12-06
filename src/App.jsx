
import './App.css'

const categories = [
  { icon: '💊', name: 'Medicamentos', description: 'Encontre o que você precisa' },
  { icon: '🧴', name: 'Dermocosméticos', description: 'Cuidados para sua pele' },
  { icon: '💪', name: 'Suplementos e Vitaminas', description: 'Mais saúde e disposição' },
  { icon: '💄', name: 'Beleza e Cuidados', description: 'Cuide de você' },
  { icon: '🧼', name: 'Higiene Pessoal', description: 'Bem-estar todos os dias' },
]

const stores = [
  {
    name: 'Unidade I',
  },
  {
    name: 'Unidade II',
  },
]

function App() {
  return (
      <div className="site">
        <header className="header">
          <div className="topbar">
            <a className="logo" href="#">
              <img
                  src="/logo-poupe-brasil-transparente.png"
                  alt="Drogarias Poupe Brasil"
              />
            </a>

            <div className="search">
              <input type="text" placeholder="O que você está procurando?" />
              <button aria-label="Pesquisar">⌕</button>
            </div>

            <a className="whatsapp" href="#contato">
              Fale conosco
            </a>
          </div>

          <nav className="nav">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#lojas">Nossas Lojas</a>
            <a href="#categorias">Categorias</a>
            <a href="#contato">Contato</a>
          </nav>
        </header>

        <main>
          <section className="hero" id="inicio">
            <div className="hero-content">
              <span className="eyebrow">DROGARIAS POUPE BRASIL</span>
              <h1>Sua saúde merece o melhor cuidado.</h1>
              <p>
                Qualidade, economia e confiança pertinho de você.
                Conte com a gente para cuidar do que mais importa.
              </p>
              <a href="#categorias" className="primary-button">
                Conheça nossos produtos
              </a>
            </div>

            <div
                className="hero-art"
                style={{
                  width: '400px',
                  height: '240px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
            >
              <img
                  src="/logo-poupe-brasil-transparente.png"
                  alt="Poupe Brasil"
                  style={{
                    width: '100%',
                    maxWidth: '400px',
                    height: '240px',
                    objectFit: 'contain',
                  }}
              />
            </div>
          </section>

          <section className="section" id="categorias">
            <div className="section-heading">
              <span className="eyebrow">EXPLORE</span>
              <h2>Nossas categorias</h2>
              <p>Tudo o que você precisa em um só lugar.</p>
            </div>

            <div className="category-grid">
              {categories.map((category) => (
                  <article className="category-card" key={category.name}>
                    <span className="category-icon">{category.icon}</span>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                    <a href="#contato">Saiba mais →</a>
                  </article>
              ))}
            </div>
          </section>

          <section className="stores-section" id="lojas">
            <div className="section-heading">
              <span className="eyebrow">ESTAMOS PERTO</span>
              <h2>Encontre nossas lojas</h2>
              <p>Conheça nossas unidades e encontre a mais próxima de você.</p>
            </div>

            <div className="stores-grid">
              {stores.map((store) => (
                  <article className="store-card" key={store.name}>
                    <span className="store-icon">📍</span>
                    <h3>{store.name}</h3>
                  </article>
              ))}
            </div>
          </section>

          <section className="benefits" id="sobre">
            <div>
              <span>❤️</span>
              <strong>Cuidado com você</strong>
              <p>Atendimento próximo e atencioso.</p>
            </div>

            <div>
              <span>💰</span>
              <strong>Economia de verdade</strong>
              <p>Qualidade e preços acessíveis.</p>
            </div>

            <div>
              <span>🚚</span>
              <strong>Entregas</strong>
              <p>Consulte nossa área de entrega.</p>
            </div>
          </section>
        </main>

        <footer className="footer" id="contato">
          <div className="footer-content">
            <div>
              <a className="logo footer-logo" href="#">
                <img
                    src="/logo-poupe-brasil.png"
                    alt="Drogarias Poupe Brasil"
                />
              </a>
              <p>Saúde, economia e cuidado para você.</p>
            </div>

            <div>
              <h3>Contato</h3>
              <p>Entre em contato com nossa equipe.</p>
            </div>

            <div>
              <h3>Nossas unidades</h3>
              <p>Encontre nossas lojas e conheça nossos serviços.</p>
            </div>
          </div>

          <div className="copyright">
            © 2026 Drogarias Poupe Brasil. Todos os direitos reservados.
          </div>
        </footer>
      </div>
  )
}

export default App
