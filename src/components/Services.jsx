import React from 'react'
import './Services.css'

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2>Nossos Serviços</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🏫</div>
            <h3>Educação Pré-Escolar</h3>
            <p>
              Oferecemos serviços educacionais para crianças em idade pré-escolar, 
              seguindo os valores e tradições salesianas.
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon">🏢</div>
            <h3>Centro D. Bosco</h3>
            <p>
              O nosso centro oferece atividades e programas para a comunidade, 
              mantendo viva a tradição salesiana.
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon">📚</div>
            <h3>Projeto "Ler em Família"</h3>
            <p>
              Promovemos a leitura e a literacia através do nosso projeto 
              "Ler em Família", fortalecendo os laços familiares.
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon">👥</div>
            <h3>Atividades Sociais</h3>
            <p>
              Organizamos eventos e atividades que unem os antigos alunos 
              e a comunidade local.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services