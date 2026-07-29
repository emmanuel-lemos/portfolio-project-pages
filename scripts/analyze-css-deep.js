import fs from "fs";
import postcss from "postcss";
import safeParser from "postcss-safe-parser";

const file = "styles/responsividade.css";

const css = fs.readFileSync(file, "utf8");

const root = postcss.parse(css, {
  parser: safeParser,
});


const selectors = {};


root.walkRules((rule) => {

  const selector = rule.selector?.trim();

  if (!selector) return;


  const props = [];

  rule.walkDecls((decl)=>{

    props.push(
      `${decl.prop}:${decl.value}`
    );

  });


  if(!selectors[selector]){
    selectors[selector]=[];
  }


  selectors[selector].push({
    line: rule.source.start.line,
    props
  });

});


Object.entries(selectors)

.filter(([_,items])=>items.length>1)

.forEach(([selector,items])=>{


console.log("\n============================");
console.log(selector);
console.log("============================");


items.forEach(item=>{

console.log("\nLinha:",item.line);

item.props.forEach(p=>{
console.log(" -",p);
});


});


});