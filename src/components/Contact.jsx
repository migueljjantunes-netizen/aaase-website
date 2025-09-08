import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contacte-nos</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Morada</h3>
                <p>Rua de Dom Bosco nº. 1381<br />2765-131 Estoril<br />Portugal</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Telefone</h3>
                <p>+351 214 662 270</p>
                <p>+351 966 864 467</p>
                <p>+351 961 337 139</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>geral@aaase.pt</p>
                <p>direccao@aaase.pt</p>
                <p>direcaogeral@aaase.pt</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🌐</div>
              <div>
                <h3>Website</h3>
                <p><a href="https://aaase.pt" target="_blank" rel="noopener noreferrer">aaase.pt</a></p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <h3>Envie-nos uma mensagem</h3>
            <form>
              <div className="form-group">
                <input type="text" placeholder="Nome" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Assunto" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Mensagem" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn-submit">Enviar Mensagem</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact