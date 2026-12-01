import StageImage from '../../../components/StageImage/StageImage';
import TwoStepSlide from '../../../components/TwoStepSlide/TwoStepSlide';
import { useVariante } from '../../../data/variante';
import styles from './FaltaResultado.module.css';

const X_ICON = { glow: '/img/objetivo/x-circle.svg', sharp: '/img/objetivo/x-circle-sharp.svg', size: 82.567, bleed: 6.2 };

const CAUSAS = [
  { title: <>Estratégia construída<br /><em>tarde demais</em></>, titleW: 519, descW: 498,
    text: 'O lançamento começa a ser planejado quando a abertura das vendas já está próxima.' },
  { title: <>Marketing e Comercial<br /><em>trabalhando separados</em></>, titleW: 503, descW: 519,
    text: 'Gera-se demanda sem uma operação preparada para transformar leads em visitas e vendas.' },
  { title: <>Dependência excessiva<br /><em>da força de vendas</em></>, titleW: 529, descW: 529,
    text: 'O incorporador entrega o resultado nas mãos de poucos corretores ou imobiliárias, sem estratégia de engajamento e distribuição.' },
  { title: <>Decisões baseadas<br /><em>em achismo</em></>, titleW: 352, descW: 528,
    text: 'Verba de mídia, estrutura comercial, incentivos e ações são definidos sem olhar o funil e as metas do lançamento' },
].map(c => ({ ...c, icon: X_ICON }));

// Fórmula VTE (Figma 885:5953): causas do estoque parado
const CAUSAS_VTE = [
  { title: <>A estratégia <em>não mudou</em></>, titleW: 519, descW: 498,
    text: 'O lançamento passou, mas Marketing e Comercial continuam trabalhando como se o produto ainda estivesse na mesma fase.' },
  { title: <>O empreendimento<br /><em>perdeu tração</em></>, titleW: 503, descW: 519,
    text: 'A novidade acabou, a comunicação esfriou e o produto deixou de ser prioridade para clientes, corretores e imobiliárias.' },
  { title: <>A força de vendas deixou<br />de <em>priorizar o produto</em></>, titleW: 529, descW: 529,
    text: 'Novos lançamentos chegaram e corretores passaram a direcionar atenção para outras oportunidades.' },
  { title: <>As decisões <em>não partem do funil</em></>, titleW: 352, descW: 528,
    text: 'Investe-se novamente em mídia, campanhas e condições comerciais sem identificar exatamente onde está o gargalo das vendas.' },
].map(c => ({ ...c, icon: X_ICON }));

// Passo 2 (Figma "Tela 2"): o bloco do título encolhe para 87,82% e vai de (578, 310) para (395, 381)
// Fórmula VTE (Figma 885:1387): outra pergunta, com o bloco começando em (740, 404)
const TITULOS = {
  vertice: {
    origin: [578, 310],
    texto: 'Por que alguns incorporadores não conseguem ter sucesso em seus',
    script: 'lançamentos?',
    causas: CAUSAS,
  },
  vte: {
    origin: [740, 404],
    texto: 'Por que o estoque',
    script: 'não gira?',
    causas: CAUSAS_VTE,
    to: { x: 440 - 740, y: 0, scale: 1 }, // passo 2: o bloco só desliza para a esquerda, no mesmo tamanho
    estilo: { title: { left: 740, top: 404, width: 362 }, script: { left: 770.07, top: 501.47 },
              line: { left: 740, top: 639, width: 287, height: 20 } },
  },
};

export default function FaltaResultado() {
  const t = TITULOS[useVariante()];
  const [ox, oy] = t.origin;
  return (
    <TwoStepSlide
      stepSuffix="/causas"
      revealOneByOne
      origin={t.origin}
      to={t.to ?? { x: 395 - ox, y: 381 - oy, scale: 56 / 63.77 }}
      background={
        <div data-anim="bg">
          <StageImage src="/img/objetivo/falta-resultado.jpg" x={-5} y={-1} width={1925} height={1082}
            style={{ opacity: 0.2 }} />
        </div>
      }
      title={<>
        <h2 className={styles.title} style={t.estilo?.title} data-anim="title-in">{t.texto}</h2>
        <p className={styles.script} style={t.estilo?.script} data-anim="title-in">{t.script}</p>
        <div className={styles.line} style={t.estilo?.line} data-anim="line" />
      </>}
      panelHeight={977}
      list={{ left: 1251, top: 86 }}
      divider={{ src: '/img/objetivo/divider.svg', width: 623.167 }}
      items={t.causas}
    />
  );
}
