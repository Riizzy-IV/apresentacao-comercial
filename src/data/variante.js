import { useSyncExternalStore } from 'react';

// Variante da apresentação: 'vertice' (Fórmula Vértice completa) ou 'vte' (Fórmula VTE, sem Marketing).
// As duas usam as mesmas telas; a variante muda o menu lateral, os atalhos e a sequência das setas.
// Escolhida pelos botões da barra inferior; guardada na sessão para sobreviver a um recarregamento.
const CHAVE = 'balzani-variante';
let atual = 'vertice';
try { atual = sessionStorage.getItem(CHAVE) === 'vte' ? 'vte' : 'vertice'; } catch { /* sem sessionStorage */ }
const ouvintes = new Set();

export const getVariante = () => atual;

export function setVariante(v) {
  if (v === atual) return;
  atual = v;
  try { sessionStorage.setItem(CHAVE, v); } catch { /* sem sessionStorage */ }
  ouvintes.forEach(fn => fn());
}

const assinar = fn => { ouvintes.add(fn); return () => ouvintes.delete(fn); };

export const useVariante = () => useSyncExternalStore(assinar, getVariante);
