import { useState } from 'react';
import { calcIMC } from './LogicIMC';
import type { IMCResult } from './LogicIMC';
import styles from './LogicIMC.module.css';

export function IMC() {
  const [peso, setPeso] = useState(0);
  const [altura, setAltura] = useState(0);
  const [resultado, setResultado] = useState<IMCResult | null>(null);

  function handleCalcular() {
    if (peso <= 0 || altura <= 0) return;
    setResultado(calcIMC(peso, altura));
  }

  const precisaMedico =
    resultado?.category === 'obesity' || resultado?.category === 'severe';

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calculadora de IMC</h1>
      <p className={styles.subtitle}>
        Descubra seu Índice de Massa Corporal e entenda o que ele significa para sua saúde.
      </p>

      <input
        className={styles.input}
        type="number"
        placeholder="Peso (kg)"
        onChange={(e) => setPeso(Number(e.target.value))}
      />

      <input
        className={styles.input}
        type="number"
        step="0.01"
        placeholder="Altura (m)"
        onChange={(e) => setAltura(Number(e.target.value))}
      />

      <button className={styles.button} onClick={handleCalcular}>
        Calcular IMC
      </button>

      {resultado && (
        <div className={`${styles.result} ${styles[resultado.category]}`}>
          <p><strong>IMC:</strong> {resultado.imc.toFixed(2)}</p>
          <p><strong>Classificação:</strong> {resultado.status}</p>

          {precisaMedico && (
            <p className={styles.medAlert}>
              ⚠️ <strong>Atenção:</strong> em casos de obesidade, recomenda-se procurar avaliação com um médico ou nutricionista.
            </p>
          )}

          <div className={styles.source}>
            <a
              href="https://www.gov.br/conitec/pt-br/midias/protocolos/resumidos/PCDTResumidodeSobrepesoObesidade.pdf.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Baseado em protocolos da OMS e Ministério da Saúde
            </a>
          </div>
        </div>
      )}

      <div className={styles.footer}>
  <p>Todos os direitos reservados.</p>
  <p>
    Desenvolvido por <a href="https://linkedin.com/in/ads-douglas-duarte" target="_blank" rel="noopener noreferrer">
      Douglas Duarte
    </a>
  </p>
  <p>© 2026</p>
</div>

    </div>
  );
}
