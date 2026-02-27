import imageDev from "./imagens/pessoa.png"
import iconGithub from "./imagens/github.png"
import iconLinkedin from "./imagens/linkdin.png"

function App() {

  return (
    <main>
      <section>
        <p>
          Olá! Seja bem-vindo(a) ao meu portfólio.
        </p>

        <p>
          Meu nome é <span>Cauã</span> e eu sou um desenvolvedor web
        </p>

        <div id="redes-sociais">
          <a href="">
            <img src={iconGithub} alt="" srcset="" />
          </a>
          <a href="">
            <img src={iconLinkedin} alt="" srcset="" />
          </a>
        </div>

        <a href="#sobreMim">
          <button>Conheça mais sobre mim</button>
        </a>
      </section>

      <section>
        <img id="imageDev" src={imageDev} />
      </section>
    </main>
  )
}

export default App