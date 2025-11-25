const componentElements = document.querySelectorAll("[data-import]");

for (let element of componentElements) {

  const url = element.getAttribute("data-import");

  fetch(url)
    .then(res => {
      if (!res.ok) throw "Component not found";
      return res.text();
    })
    .then(html => {

      // Replace variables like {{label}} with data-label

      html = html.replace(/{{(.*?)}}/g, (match, key) => {
        return element.dataset[key.trim()] || "";
    })

      // html = html.replace(/{{(.*?)}}/g, (match, key) => {
      //   const value = element.dataset[key.trim()];
      //   return value || "";
      // });

      element.innerHTML = html;
      loadComponentScripts(element);
    })
    .catch(() => {
      element.innerHTML = `<h4>Component not found</h4>`;
    });
}

// function loadComponentScripts(element) {
//   const scripts = element.querySelectorAll("script");

//   for (let oldScript of scripts) {
//     const newScript = document.createElement("script");

//     if (oldScript.src) newScript.src = oldScript.src;
//     else newScript.textContent = oldScript.textContent;

//     oldScript.remove();
//     document.body.appendChild(newScript);
//   }
// }
