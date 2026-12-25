/* CoCArmy | Clan Castle defense, TH19
   Edit only this file to adjust troop counts, add variants or move a row.
   A block is either a list of troops or an object containing alternative lists.
   Blocks are additive; exactly one alternative is selected from each choice.
   All possible combinations are validated for 60 housing space and duplicate types.
   The MAIN/TEST distinction is the agreed testing priority, not a win-rate ranking. */

const TROOPS = {
  ice_golem:     { space: 15, name: 'Ice Golem' },
  furnace:       { space: 18, name: 'Furnace' },
  witch:         { space: 12, name: 'Witch' },
  headhunter:    { space: 6,  name: 'Headhunter' },
  balloon:       { space: 5,  name: 'Balloon' },
  minion:        { space: 2,  name: 'Minion' },
  goblin:        { space: 1,  name: 'Goblin' },
  archer:        { space: 1,  name: 'Archer' },
  rocket_balloon:{ space: 8,  name: 'Rocket Balloon' },
  super_minion:  { space: 12, name: 'Super Minion' },
  ice_hound:     { space: 40, name: 'Ice Hound' },
  inferno_dragon:{ space: 15, name: 'Inferno Dragon' },
  lava_hound:    { space: 30, name: 'Lava Hound' },
  super_dragon:  { space: 40, name: 'Super Dragon' },
  super_witch:   { space: 40, name: 'Super Witch' },
  valkyrie:      { space: 8,  name: 'Valkyrie' },
  baby_dragon:   { space: 10, name: 'Baby Dragon' }
};
// Aliases only for editing the combinations below.
const I = 'ice_golem', F = 'furnace', W = 'witch', H = 'headhunter',
      B = 'balloon', M = 'minion', G = 'goblin', A = 'archer', R = 'rocket_balloon',
      S = 'super_minion', IH = 'ice_hound', D = 'inferno_dragon', L = 'lava_hound',
      SD = 'super_dragon', SW = 'super_witch', V = 'valkyrie';
const choose = (...alternatives) => ({ alternatives });
// A 12-column grid: span=12 fills the row; smaller spans allow side-by-side groups.
// A single occurrence of a troop icon represents the entire quantity.
const SECTIONS_60 = [
  { title: 'MAIN', className: 'main', groups: [
    { id: '01', span: 12, blocks: [ [[I,2],[F,1]], choose([[W,1]], [[H,2]], [[B,2],[M,1]]) ] },
    { id: '02', span: 7, blocks: [ [[F,1],[W,1]], choose([[H,5]], [[H,4],[G,6]]) ] },
    { id: '03', span: 5, blocks: [ [[F,1],[R,3],[H,3]] ] },
    { id: '04', span: 12, blocks: [ [[I,1],[F,1]], choose([[W,1],[H,2],[G,3]], [[W,1],[R,1],[A,7]], [[W,2],[A,3]]) ] },
    { id: '05', span: 9, blocks: [ [[I,2]], choose([[H,5]], [[W,2],[A,6]], [[R,3],[H,1]]) ] },
    { id: '06', span: 3, blocks: [ [[I,4]] ] },
    { id: '07', span: 12, blocks: [ [[I,3]], choose([[W,1],[M,1],[A,1]], [[A,15]]) ] },
  ]},
  { title: 'TEST', className: 'test', groups: [
    { id: '01', span: 9, blocks: [ [[IH,1]], choose([[D,1]], [[I,1]]), [[A,5]] ] },
    { id: '02', span: 3, blocks: [ [[L,2]] ] },
    { id: '03', span: 6, blocks: [ choose([[W,5]], [[W,4],[H,2]]) ] },
    { id: '04', span: 6, blocks: [ [[I,2],[S,2],[A,6]] ] },
    { id: '05', span: 5, blocks: [ [[I,1],[SD,1],[A,5]] ] },
    { id: '06', span: 7, blocks: [ choose([[S,4],[H,1],[M,3]], [[S,5]]) ] },
    { id: '07', span: 6, blocks: [ [[SW,1],[W,1],[V,1]] ] },
    { id: '08', span: 6, blocks: [ [[F,3],[A,6]] ] },
  ]}
];

// 55-space guide. Main includes all eight original setups, with the
// requested Goblin substitution, plus source-backed alternatives.
const BD = 'baby_dragon';
const SECTIONS_55 = [
  { title: 'MAIN', className: 'main', groups: [
    { id:'01', span:12, blocks:[ [[I,2],[F,1]], choose([[H,1],[G,1]], [[A,7]], [[B,1],[M,1]]) ] },
    { id:'02', span:12, blocks:[ [[I,1],[F,1]], choose([[R,2],[H,1]], [[H,3],[G,4]], [[R,2],[A,6]]) ] },
    { id:'03', span:12, blocks:[ [[I,2]], choose([[H,4],[G,1]], [[W,2],[A,1]], [[R,3],[A,1]]) ] },
    { id:'04', span:12, blocks:[ [[I,3]], choose([[B,2]], [[BD,1]], [[A,10]]) ] },
    { id:'05', span:5, blocks:[ [[I,1],[W,1],[F,1],[R,1],[A,2]] ] },
    { id:'06', span:4, blocks:[ [[I,1],[F,2],[A,4]] ] },
    { id:'07', span:3, blocks:[ [[I,1],[SD,1]] ] },
  ]},
  { title:'TEST', className:'test', groups:[
    { id:'01', span:7, blocks:[ [[IH,1]], choose([[D,1]], [[I,1]]) ] },
    { id:'02', span:5, blocks:[ [[I,2],[A,25]] ] },
    { id:'03', span:6, blocks:[ [[I,2],[S,2],[A,1]] ] },
    { id:'04', span:6, blocks:[ [[I,2],[S,1],[H,1],[G,7]] ] },
    { id:'05', span:12, blocks:[ [[F,1]], choose([[W,2],[H,2],[G,1]], [[W,3],[A,1]]) ] },
    { id:'06', span:6, blocks:[ [[W,4],[H,1],[G,1]] ] },
    { id:'07', span:6, blocks:[ [[S,4],[B,1],[M,1]] ] },
    { id:'08', span:7, blocks:[ [[F,1],[H,6],[G,1]] ] },
    { id:'09', span:5, blocks:[ [[A,55]] ] },
  ]}
];
const GUIDES = {
  55: { label:'TH17–18', halls:['town_hall_17','town_hall_18'], sections:SECTIONS_55 },
  60: { label:'TH19', halls:['town_hall_19'], sections:SECTIONS_60 }
};
