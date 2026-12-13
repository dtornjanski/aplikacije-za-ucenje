function withMathPrep(fragment,read) {
  const opening='<section class="levels" aria-label="Odaberi težinu">';
  const cleaned=fragment
    .replace(/<!--prep-home-->[\s\S]*?<!--\/prep-home-->/g,'')
    .replace(/\n?<!--prep-module-->[\s\S]*?<!--\/prep-module-->/g,'');
  if(!cleaned.includes(opening)) throw Error('Nedostaje početna stranica matematike.');
  const launch='<section class="mp-entry"><div class="mp-book" aria-hidden="true">🎯</div><div><strong>Priprema za test</strong><span>Zbrajanje i oduzimanje do 100</span></div><button type="button" data-mp="open">Otvori pripremu →</button></section>';
  const engine=read('math-prep/engine.js');
  const app=read('math-prep/app.js');
  const styles=read('math-prep/styles.css');
  const script=`(function () {\n'use strict';\n${engine}\n${app}\ninstallPrep();\n})();`;
  new Function(script);
  return cleaned.replace(opening,'<!--prep-home-->'+launch+'<!--/prep-home-->'+opening)+
    `\n<!--prep-module--><style>${styles}</style>\n<script>${script}</script><!--/prep-module-->`;
}

module.exports = withMathPrep;
