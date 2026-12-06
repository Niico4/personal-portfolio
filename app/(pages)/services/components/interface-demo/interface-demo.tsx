import { DemoStage } from '../demo-stage';
import { InterfaceComparison } from './interface-comparison';

export const InterfaceDemo = () => (
  <DemoStage
    label="Una factura, dos experiencias"
    note="Una buena interfaz hace evidente qué hacer, sin perder acceso a la información."
  >
    <InterfaceComparison />
  </DemoStage>
);
