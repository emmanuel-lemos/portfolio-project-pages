import fs from "fs";
import postcss from "postcss";
import safeParser from "postcss-safe-parser";



/*
==========================================================
CSS SMART MERGER

- Mantém media queries
- Junta seletores iguais
- Remove duplicações
- Mantém última propriedade declarada
- Detecta conflitos reais
==========================================================
*/



const inputFile =
  "./styles/responsividade.css";


const outputFile =
  "./styles/responsividade.merged.css";




const css =
  fs.readFileSync(inputFile, "utf8");



const root =
  postcss.parse(
    css,
    {
      parser:safeParser
    }
  );




/*
==========================================================
ESTRUTURA DE ARMAZENAMENTO
==========================================================
*/


const contexts = new Map();



function getContext(media){


  if(!contexts.has(media)){

    contexts.set(
      media,
      new Map()
    );

  }


  return contexts.get(media);

}





const conflicts=[];



/*
==========================================================
PROCESSA REGRAS
==========================================================
*/


function processNodes(nodes, media="global"){


  const context =
    getContext(media);



  nodes.forEach(node=>{


    /*
    -----------------------------
    MEDIA QUERY
    -----------------------------
    */


    if(
      node.type==="atrule"
      &&
      node.name==="media"
    ){


      processNodes(
        node.nodes || [],
        node.params
      );


      return;

    }





    /*
    -----------------------------
    RULE
    -----------------------------
    */


    if(node.type==="rule"){



      const selector =
        node.selector.trim();




      if(!context.has(selector)){


        context.set(
          selector,
          {
            props:new Map(),
            order:[]
          }
        );


      }



      const rule =
        context.get(selector);





      node.nodes
      ?.filter(
        n=>n.type==="decl"
      )
      .forEach(decl=>{



        const prop =
          decl.prop;



        const value =
          decl.value;




        if(
          rule.props.has(prop)
        ){


          const old =
            rule.props.get(prop);



          if(old.value !== value){


            conflicts.push({

              selector,

              media,

              property:prop,

              old:{
                line:old.line,
                value:old.value
              },

              new:{
                line:decl.source.start.line,
                value
              }

            });


          }



        }



        /*
        Última declaração vence
        igual CSS normal
        */


        rule.props.set(
          prop,
          {

            value,

            important:
              decl.important,

            line:
              decl.source.start.line

          }
        );



      });



    }



  });



}




processNodes(root.nodes);






/*
==========================================================
GERAR CSS NOVO
==========================================================
*/


const output =
postcss.root();



function buildContext(media, selectors){



  const container =
    media==="global"
      ? output
      : postcss.atRule({
          name:"media",
          params:media
        });




  selectors.forEach(
    (data, selector)=>{


      const rule =
      postcss.rule({
        selector
      });



      data.props.forEach(
        (value, prop)=>{


          rule.append(

            postcss.decl({

              prop,

              value:value.value,

              important:
                value.important

            })

          );


        }
      );



      container.append(rule);



    }
  );




  if(media!=="global"){

    output.append(container);

  }



}




for(
 const [
  media,
  selectors
 ] of contexts
){


 buildContext(
  media,
  selectors
 );


}






/*
==========================================================
SALVAR
==========================================================
*/


fs.writeFileSync(
  outputFile,
  output.toString()
);





/*
==========================================================
RELATÓRIO
==========================================================
*/


console.log(`

==============================
CSS SMART MERGER
==============================


Arquivo gerado:

${outputFile}


Contextos:

${contexts.size}


Conflitos reais:

${conflicts.length}


`);





if(conflicts.length){


console.log(
"=============================="
);

console.log(
"CONFLITOS ENCONTRADOS"
);

console.log(
"=============================="
);



conflicts.forEach(c=>{


console.log(`

${c.selector}

Contexto:
${c.media}


Propriedade:
${c.property}


Anterior:
linha ${c.old.line}
${c.old.value}


Novo:
linha ${c.new.line}
${c.new.value}


------------------------------

`);


});



}



console.log(
"Finalizado."
);