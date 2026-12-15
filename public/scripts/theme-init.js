(() => {const root=document.documentElement;root.classList.add('js');try{root.dataset.theme=localStorage.getItem('portfolio-theme')==='dark'?'dark':'light';}catch{root.dataset.theme='light';}})();
