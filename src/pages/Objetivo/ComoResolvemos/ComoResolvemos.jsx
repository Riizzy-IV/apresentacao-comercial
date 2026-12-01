import StageImage from '../../../components/StageImage/StageImage';
import TwoStepSlide from '../../../components/TwoStepSlide/TwoStepSlide';
import { useVariante } from '../../../data/variante';
import styles from './ComoResolvemos.module.css';

const CHECK_ICON = { glow: '/img/objetivo/check-circle.svg', sharp: '/img/objetivo/check-circle-sharp.svg', size: 87.6, bleed: 8.8 };

const DIFERENCIAIS = [
  { title: <>Não somos <em>apenas uma agência</em></>, titleLH: 1.3, descW: 576,
    text: 'Somos uma lançadora especializada no mercado imobiliário, vivendo lançamentos todos os dias há mais de 5 anos.' },
  { title: <>De incorporador para <em>incorporador</em></>, titleW: 494, titleLH: 1.3, descW: 576,
    text: 'Não falamos apenas de teoria. Também incorporamos e conhecemos, do outro lado da mesa, os riscos e as decisões de um lançamento.' },
  { title: <>Estratégia antes da <em>execução</em></>, titleW: 579, descW: 579,
    text: 'Ajudamos o incorporador a estruturar o lançamento antes de colocar Marketing e Comercial em operação.' },
  { title: 'Marketing e Comercial conectados', titleW: 575, descW: 575,
    text: 'Não paramos na geração de leads. Ajudamos a estruturar House, SDR, corretores, imobiliárias, Meeting, incentivos e o processo comercial.' },
].map(d => ({ ...d, icon: CHECK_ICON }));

// Fórmula VTE (Figma 885:5772): diferenciais para empreendimento com estoque
const DIFERENCIAIS_VTE = [
  { title: <>Diagnóstico <em>antes da execução</em></>, titleLH: 1.3, descW: 576,
    text: 'Analisamos produto, preço, comunicação, mídia, força de vendas e todo o funil para identificar onde as vendas estão travando.' },
  { title: <>Uma nova estratégia<br /><em>para um novo momento</em></>, titleW: 494, titleLH: 1.3, descW: 576,
    text: 'O produto já foi lançado. Por isso, a estratégia precisa ser diferente daquela utilizada na abertura das vendas.' },
  { title: <>Marketing e Comercial <em>conectados</em></>, titleW: 579, descW: 579,
    text: 'Não trabalhamos apenas geração de leads. Atuamos também sobre atendimento, visitas, corretores, imobiliárias, incentivos e conversão.' },
  { title: <>Plano de ataque<br /><em>orientado a vendas</em></>, titleW: 575, descW: 544,
    text: 'Estruturamos ações específicas para recuperar tração, gerar urgência e acelerar o giro das unidades disponíveis.' },
].map(d => ({ ...d, icon: CHECK_ICON }));

// Passo 2 (Figma "Tela 4"): o bloco do título encolhe para 72,95% e vai de (740, 279) para (475, 293)
// Fórmula VTE (Figma 885:5720): "…entra em um empreendimento com estoque?", bloco começando 44px acima
const TITULOS = {
  vertice: { origin: [740, 279], fim: 'Entra em um lançamento?', itens: DIFERENCIAIS },
  vte: {
    origin: [740, 235], fim: 'Entra em um empreendimento com estoque?', itens: DIFERENCIAIS_VTE,
    destinoX: 427, // passo 2: o bloco vai para (427, 293), mais à esquerda que na Fórmula Vértice
    estilo: { top: { top: 235 }, script: { top: 362.49 }, bottom: { left: 821, top: 545, width: 758 },
              line: { left: 821, top: 781 } },
  },
};

export default function ComoResolvemos() {
  const t = TITULOS[useVariante()];
  const [ox, oy] = t.origin;
  return (
    <TwoStepSlide
      stepSuffix="/diferenciais"
      revealOneByOne
      origin={t.origin}
      to={{ x: (t.destinoX ?? 475) - ox, y: 293 - oy, scale: 56 / 76.769 }}
      background={
        /* vídeo da obra em "overlay" a 50% sobre o azul (conferido contra o export do Figma).
           A animação fica no próprio vídeo: um wrapper com opacidade isolaria a mesclagem. */
        <StageImage
          src="/img/objetivo/como-resolvemos-poster.jpg"
          video="/videos/como-resolvemos.mp4"
          x={1} y={-1} width={1920} height={1080}
          style={{ opacity: 0.5, mixBlendMode: 'overlay' }}
          data-anim="bg"
        />
      }
      title={<>
        <p className={styles.top} style={t.estilo?.top} data-anim="title-in">O que muda quando a</p>
        <p className={styles.script} style={t.estilo?.script} data-anim="title-in">Balzani</p>
        <p className={styles.bottom} style={t.estilo?.bottom} data-anim="title-in">{t.fim}</p>
        <div className={styles.line} style={t.estilo?.line} data-anim="line" />
      </>}
      panelHeight={999}
      list={{ left: 1179, top: 109, width: 671 }}
      divider={{ src: '/img/objetivo/divider-2.svg', width: 671 }}
      items={t.itens}
    />
  );
}
