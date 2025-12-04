
const componentElements = document.querySelectorAll("[data-import]");
console.log(componentElements)

const renderComponents = async (elements)=>{
    for (let element of elements) {

        const dataImport = element.getAttribute("data-import")
        try{
          const res = await fetch(dataImport)
          if (!res.ok) throw "Not found";
          const component = await res.text();
          element.innerHTML = component;
          loadComponentScripts(element);
        }
        catch(err) {
          element.innerHTML = `<h4>Component not found</h4>`;
          console.error(err)
        };

    }
}

function loadComponentScripts(element){
  const scripts = element.querySelectorAll("script");

  for (let script of scripts) {
      const newScript = document.createElement("script");

      // if (script.src) newScript.src = script.src;
      // if (script.textContent) newScript.textContent = script.textContent;
      if (script.src) {
          newScript.src = script.src;
      } else if (script.textContent) {
          newScript.textContent = `(function(){ ${script.textContent} })();`;
      }


      script.remove();
      document.body.appendChild(newScript);
  }
}

// document.addEventListener("DOMContentLoader", ()=>{
//   renderComponents(componentElements);
// })

renderComponents(componentElements);

