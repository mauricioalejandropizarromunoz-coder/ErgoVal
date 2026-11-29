import fs from 'node:fs';
import path from 'node:path';

const cursoPath = path.resolve('public', 'assets', 'campus_uploads', 'curso.json');
const raw = fs.readFileSync(cursoPath, 'utf-8');
const cursoData = JSON.parse(raw);

const pdfNames = [
  'Cuadernillo_S01_Fundamentos_factores_de_riesgo_y_sele.pdf',
  'Cuadernillo_S02_Fotogrametr_a_con_Kinovea_y_medici_n_a.pdf',
  'Cuadernillo_S03_Biomec_nica_laboral_y_sistema_de_palan.pdf',
  'Cuadernillo_S04_Carga_postural.pdf',
  'Cuadernillo_S05_Carga_postural_de_cuerpo_completo.pdf',
  'Cuadernillo_S06_Levantamiento_manual_de_cargas.pdf',
  'Cuadernillo_S07_Empuje_tracci_n_y_transporte.pdf',
  'Cuadernillo_S08_Movimientos_repetitivos.pdf',
  'Cuadernillo_S09_Ambiente_t_rmico.pdf',
  'Cuadernillo_S10_Oficinas.pdf',
];

console.log('Building expanded ErgoCourseCatalog from curso.json with 10 questions per chapter...');
// We can generate code for ergoCourseCatalog.ts
