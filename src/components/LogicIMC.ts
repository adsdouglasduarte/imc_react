export type IMCResult = {
    imc: number;
    status: string;
    category: 'under' | 'normal' | 'over' | 'obesity' | 'severe';
}


export const calcIMC = (weight: number, height: number): IMCResult => {
  const imc = weight / (height * height);

  if (imc < 18.5) return { imc, status: 'Abaixo do peso', category: 'under' };
  if (imc < 25) return { imc, status: 'Peso normal', category: 'normal' };
  if (imc < 30) return { imc, status: 'Sobrepeso', category: 'over' };
  if (imc < 40) return { imc, status: 'Obesidade', category: 'obesity' };

  return { imc, status: 'Obesidade grave', category: 'severe' };
};
