import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>Sobre a AAASE</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              A AAASE - Associação dos Antigos Alunos Salesianos do Estoril é constituída 
              por antigos alunos salesianos, na sua maioria da Escola Salesiana do Estoril, 
              cuja fundação oficial data de 9 de Setembro de 1977.
            </p>
            <p>
              Nossa missão é manter vivos os valores salesianos, promovendo a união entre 
              os antigos alunos e contribuindo para o desenvolvimento educacional e social 
              da comunidade do Estoril.
            </p>
            <div className="founding-info">
              <h3>História</h3>
              <p><strong>Fundação:</strong> 9 de Setembro de 1977</p>
              <p><strong>Localização:</strong> Estoril, Portugal</p>
              <p><strong>Valores:</strong> Educação, Solidariedade, Tradição Salesiana</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About