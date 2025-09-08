import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AAASE</h3>
            <p>Associação dos Antigos Alunos Salesianos do Estoril</p>
            <p>Unindo gerações desde 1977</p>
          </div>
          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#home">Início</a></li>
              <li><a href="#about">Sobre Nós</a></li>
              <li><a href="#services">Serviços</a></li>
              <li><a href="#reports">Relatório e Contas</a></li>
              <li><a href="#contact">Contacto</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>📍 Rua de Dom Bosco nº. 1381, Estoril</p>
            <p>📞 +351 214 662 270</p>
            <p>📧 geral@aaase.pt</p>
          </div>
          <div className="footer-section">
            <h4>Redes Sociais</h4>
            <div className="social-links">
              <a href="https://www.facebook.com/aaasestoril" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://www.instagram.com/aaasestoril" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 AAASE - Associação dos Antigos Alunos Salesianos do Estoril. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer