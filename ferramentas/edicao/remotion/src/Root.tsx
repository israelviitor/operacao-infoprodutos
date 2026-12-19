import {Composition} from 'remotion';
import {Criativo} from './Criativo';
import * as V from './videos';
import * as M from './mm';
import * as N from './nl';
import * as MS from './ms';
import * as ID from './id';
const list = {C01: V.C01, C02: V.C02, C03: V.C03, C04: V.C04, C05: V.C05, C04H2: V.C04H2, C04H3: V.C04H3, C02H2: V.C02H2, C04H4: V.C04H4, C05H2: V.C05H2, C06: V.C06, C07: V.C07};
export const Root: React.FC = () => (
  <>
    {Object.entries(list).map(([id, cfg]) => (
      <Composition key={id} id={id} component={Criativo as any} durationInFrames={Math.round(cfg.dur * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg}} />
    ))}
    <Composition id="MM01-teste" component={Criativo as any} durationInFrames={Math.round(20.4 * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg: M.MM01}} />
    {Object.entries({MM01: M.MM01, MM02: M.MM02, MM03: M.MM03, MM04: M.MM04, MM05: M.MM05, MM06: M.MM06, MM07: M.MM07}).map(([id, cfg]) => (
      <Composition key={id} id={id} component={Criativo as any} durationInFrames={Math.round(cfg.dur * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg}} />
    ))}
    <Composition id="ID01-teste" component={Criativo as any} durationInFrames={Math.round(22.36 * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg: ID.ID01}} />
    {Object.entries({ID01: ID.ID01, ID02: ID.ID02, ID03: ID.ID03, ID04: ID.ID04, ID04H2: ID.ID04H2, ID04H3: ID.ID04H3, ID05: ID.ID05}).map(([id, cfg]) => (
      <Composition key={id} id={id} component={Criativo as any} durationInFrames={Math.round(cfg.dur * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg}} />
    ))}
    <Composition id="MS01-teste" component={Criativo as any} durationInFrames={Math.round(28.56 * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg: MS.MS01}} />
    {Object.entries({MS01: MS.MS01, MS02: MS.MS02, MS03: MS.MS03, MS04: MS.MS04, MS05: MS.MS05, MS06: MS.MS06, MS07: MS.MS07}).map(([id, cfg]) => (
      <Composition key={id} id={id} component={Criativo as any} durationInFrames={Math.round(cfg.dur * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg}} />
    ))}
    <Composition id="NL01-teste" component={Criativo as any} durationInFrames={Math.round(19.64 * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg: N.NL01}} />
    {Object.entries({NL01: N.NL01, NL02: N.NL02, NL03: N.NL03, NL04: N.NL04, NL05: N.NL05, NL06: N.NL06, NL07: N.NL07}).map(([id, cfg]) => (
      <Composition key={id} id={id} component={Criativo as any} durationInFrames={Math.round(cfg.dur * 30)} fps={30} width={1080} height={1920} defaultProps={{cfg}} />
    ))}
  </>
);
