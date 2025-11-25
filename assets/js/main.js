const componentElements = document.querySelectorAll("[data-import]");

const renderComponents = (elements)=>{
    for (let element of elements) {

        const dataImport = element.getAttribute("data-import");

        fetch(dataImport)
          .then((res) => {
              if (!res.ok) throw "Not found";
              return res.text();
          })
          .then((component) => {
            element.innerHTML = component;
            loadComponentScripts(element);
          })
          .catch(() => {
            element.innerHTML = `<h4>Component not found</h4>`;
          });

    }
}

function loadComponentScripts(element){
  const scripts = element.querySelectorAll("script");

  for (let script of scripts) {
      const newScript = document.createElement("script");

      if (script.src) newScript.src = script.src;
      if (script.textContent) newScript.textContent = script.textContent;

      script.remove();
      document.body.appendChild(newScript);
  }
}

renderComponents(componentElements);


  const links = document.querySelectorAll(".sidebar li");
    const pageContainer = document.getElementById("pageContainer");

  links.forEach(link => {
    link.addEventListener("click", () => {
      const page = link.getAttribute("data-page");
      pageContainer.innerHTML = `<div data-import="${page}"></div>`;
      renderComponents(document.querySelectorAll("[data-import]"));
    });
  });


// const fibonacci = (num)=>{
//     if (num < 0){
//         return(`${num} must be more than 0`)
//     }
//     if(num == 0 || num ==1){
//         return(num)
//     }
//     return fibonacci(num - 1)+ fibonacci(-2)
// }
// console.log()