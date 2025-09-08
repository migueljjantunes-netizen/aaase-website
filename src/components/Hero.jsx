import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>AAASE</h1>
        <h2>Associação dos Antigos Alunos Salesianos do Estoril</h2>
        <p>Unindo gerações, preservando valores salesianos desde 1977</p>
        <div className="hero-buttons">
          <a href="#about" className="btn-primary">Saiba Mais</a>
          <a href="#contact" className="btn-secondary">Contacte-nos</a>
        </div>
      </div>
    </section>
  )
}

export default Hero