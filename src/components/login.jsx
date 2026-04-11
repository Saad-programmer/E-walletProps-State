import Header from "./header"
import Footer from "./footer"


export default function Login() {
  return (
    <>
      <Header />
      <section className="hero">
        <div className="hero-content">
          <h1>Connexion</h1>
          <p>
            Accédez à votre E-Wallet en toute sécurité et gérez vos transactions en toute confiance.
          </p>
          <form className="login-form">
            <div className="input-group">
              <input
                type="email"
                placeholder="Adresse e-mail"
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="Mot de passe"
                required
              />
            </div>
            <button type="button" className="btn btn-primary">
              Se connecter
            </button>
          </form>
        </div>
        <div className="hero-image">
          <img src="/src/assets/e-Wallet6.gif" alt="Illustration de connexion"/>
        </div>
      </section>
      <Footer />
    </>
  )
}