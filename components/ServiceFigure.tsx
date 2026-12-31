import type { ServiceIcon } from "@/lib/services";

// Figures construites avec les trois pièces du logo : le montant, l'arche et
// le carré. `className="q"` désigne le carré, seul élément coloré.
const FIGURES: Record<ServiceIcon, React.ReactNode> = {
  // Un téléphone : une arche fermée, son bouton est le curseur.
  mobile: (
    <>
      <path fillRule="evenodd" d="M90 400V120A110 110 0 0 1 310 120V400ZM130 330H270V120A70 70 0 0 0 130 120Z" />
      <path className="q" d="M182 347H218V383H182Z" />
    </>
  ),
  // Une page : des montants couchés, une épaule, un bloc.
  web: (
    <>
      <path d="M20 40H260A120 120 0 0 1 380 160H20Z" />
      <path d="M20 180H180V400H20ZM200 180H380V220H200ZM200 240H320V280H200Z" />
      <path className="q" d="M200 300H300V400H200Z" />
    </>
  ),
  // Un outil métier : des modules assemblés, tous différents.
  app: (
    <>
      <path d="M20 160V100A60 60 0 0 1 140 100V160ZM160 40H220A60 60 0 0 1 280 100V160H160ZM300 40H380V160H300Z" />
      <path d="M20 180H140V280H20ZM300 180H320A60 60 0 0 1 380 240V280H300ZM20 300H80V400H20ZM100 400V360A60 60 0 0 1 220 360V400ZM240 300H380V400H240Z" />
      <path className="q" d="M160 180H280V280H160Z" />
    </>
  ),
  // Des services distincts, réunis autour d'un seul point.
  erp: (
    <>
      <path d="M0 400V220A200 200 0 0 1 400 220V400H360V220A160 160 0 0 0 40 220V400Z" />
      <path d="M60 400V220A140 140 0 0 1 340 220V400H300V220A100 100 0 0 0 100 220V400Z" />
      <path d="M120 400V220A80 80 0 0 1 280 220V400H240V220A40 40 0 0 0 160 220V400Z" />
      <path className="q" d="M180 360H220V400H180Z" />
    </>
  ),
  // Un sac : l'arche sert d'anse.
  cart: (
    <>
      <path d="M110 160V130A90 90 0 0 1 290 130V160H250V130A50 50 0 0 0 150 130V160Z" />
      <path fillRule="evenodd" d="M40 180H360V400H40ZM250 290H310V350H250Z" />
      <path className="q" d="M250 290H310V350H250Z" />
    </>
  ),
  // Par défaut : le « m » du logo.
  code: (
    <>
      <path d="M40 120H132A92 92 0 0 1 200 150A92 92 0 0 1 360 212V295H310V212A42 42 0 0 0 225 212V370H175V212A42 42 0 0 0 90 212V370H40Z" />
      <path className="q" d="M310 320H360V370H310Z" />
    </>
  ),
};

export default function ServiceFigure({ icon }: { icon: ServiceIcon }) {
  return (
    <svg className="figure" viewBox="0 0 400 400" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      {FIGURES[icon]}
    </svg>
  );
}
