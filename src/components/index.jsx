import Header from "./Header"
import Footer from "./Footer"

export default function IndexScreen() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>E-Wallet</h1>
            <p>Gérez vos finances facilement et en toute sécurité.</p>
            <div className="buttons">
              <button className="btn btn-primary">Login</button>
              <button className="btn btn-secondary">Sign in</button>
            </div>
          </div>
          <div className="hero-image">
            <img src="/src/assets/e-Wallet6.gif" alt="E-Wallet Illustration"/>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}