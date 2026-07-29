import fs from "fs";
import postcss from "postcss";
import safeParser from "postcss-safe-parser";


// ==================================================
// CONFIGURAÇÃO
// ==================================================

const file = "./styles/responsividade.css";

const outputFile = "./css-conflicts-report.txt";



// ==================================================
// LEITURA DO CSS
// ==================================================

if (!fs.existsSync(file)) {

  console.error(`
================================
CSS NÃO ENCONTRADO
================================

Arquivo:
${file}

`);

  process.exit(1);

}



const css = fs.readFileSync(
  file,
  "utf8"
);



const root = postcss.parse(
  css,
  {
    parser:safeParser
  }
);




// ==================================================
// BANCO DE DADOS
// ==================================================

const selectors = {};

const report = [];




// ==================================================
// ANALISADOR
// ==================================================

function walkRules(node, media="global"){


  if(!node || !node.nodes)
    return;



  node.nodes.forEach(child=>{


    // -----------------------------
    // MEDIA QUERY
    // -----------------------------

    if(
      child.type==="atrule" &&
      child.name==="media"
    ){

      walkRules(
        child,
        child.params
      );


      return;

    }




    // -----------------------------
    // SELECTOR
    // -----------------------------

    if(child.type==="rule"){



      const selector =
        child.selector.trim();



      const key =
        `${media}|||${selector}`;




      if(!selectors[key]){

        selectors[key]=[];

      }





      selectors[key].push({

        line:
          child.source.start.line,


        props:

          child.nodes

          ?.filter(
            n=>n.type==="decl"
          )

          .map(n=>({

            name:n.prop,

            value:n.value,

            line:
              n.source.start.line

          }))

          || []

      });



    }




  });


}




walkRules(root);





// ==================================================
// CABEÇALHO
// ==================================================

console.log(`

==============================
CSS SMART CONFLICT ANALYZER
==============================


Arquivo:
${file}

`);





// ==================================================
// DUPLICAÇÕES ESTRUTURAIS
// ==================================================

console.log(`
==============================
DUPLICAÇÕES ESTRUTURAIS
==============================
`);



let duplicates = 0;



for(const key in selectors){


  const blocks =
    selectors[key];



  if(blocks.length <= 1)
    continue;



  duplicates++;


  const [
    media,
    selector
  ] = key.split("|||");



  console.log(`
${selector}

Contexto:
${media}

Linhas:
${blocks.map(
b=>b.line
).join(", ")}

`);

}



if(!duplicates){

console.log(
"Nenhuma duplicação estrutural."
);

}





// ==================================================
// CONFLITOS REAIS
// ==================================================

console.log(`
==============================
CONFLITOS REAIS
==============================
`);




let conflicts = 0;



for(const key in selectors){



  const blocks =
    selectors[key];



  if(blocks.length <= 1)
    continue;




  const [
    media,
    selector
  ] = key.split("|||");




  const history = {};




  blocks.forEach(block=>{


    block.props.forEach(prop=>{


      if(!history[prop.name]){

        history[prop.name]=[];

      }



      history[prop.name].push({

        line:
          prop.line,


        value:
          prop.value

      });



    });


  });






  for(const prop in history){



    const values =
      [
        ...new Set(
          history[prop]
          .map(
            item=>item.value
          )
        )
      ];





    // ignora duplicações idênticas

    if(values.length <= 1)
      continue;




    conflicts++;




    const text = `

================================

🔴 CONFLITO REAL


Selector:
${selector}


Contexto:
${media}


Propriedade:
${prop}



${history[prop]
.map(item=>`

Linha:
${item.line}

Valor:
${item.value}

`)
.join("\n")}


`;




    report.push(text);



    console.log(text);



  }




}






// ==================================================
// GERAR RELATÓRIO
// ==================================================

if(report.length){



fs.writeFileSync(

  outputFile,

  report.join("\n"),

  "utf8"

);



console.log(`

==============================

RELATÓRIO GERADO

Arquivo:
${outputFile}


Conflitos:
${conflicts}


==============================

`);



}else{



console.log(`

Nenhum conflito real encontrado.

`);

}




// ==================================================
// RESUMO
// ==================================================

const medias =
Object.keys(selectors)
.filter(
key=>key.includes("max-width")
);



console.log(`

==============================
RESUMO
==============================


Seletores analisados:
${Object.keys(selectors).length}


Media queries:
${medias.length}


Conflitos reais:
${conflicts}


Finalizado.


`);