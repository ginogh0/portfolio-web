/** Estilos que se repiten en toda la página. */
const pill =
  'inline-flex min-h-12 w-fit items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[15px] leading-tight font-semibold transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5'

export const pillCeleste = `${pill} bg-celeste text-ink hover:bg-white`
export const pillDark = `${pill} bg-ink text-white hover:bg-azul`
export const pillOutline = `${pill} border border-ink/40 hover:border-ink hover:bg-ink hover:text-white`

/** Link de texto con lugar de sobra para el dedo. */
export const lineLink =
  'inline-flex min-h-11 w-fit items-center gap-2 font-semibold underline decoration-1 underline-offset-[5px] hover:decoration-2'

export const sectionTitle = 'text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02] font-semibold tracking-[-0.05em]'
export const wrap = 'mx-auto w-full max-w-6xl px-5'
export const sectionPad = 'py-16 md:py-28'
