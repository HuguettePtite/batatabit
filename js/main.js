document.addEventListener('DOMContentLoaded', function() {

    const swictherTheme = document.querySelector('.main__check'); //boton
    const root = document.documentElement;

    if(root.getAttribute('data-theme') === 'dark'){
      swictherTheme.checked = true;      
    } 

    function toggleTheme(){
        
        const setTheme = this.checked ? 'dark' : 'light';
        root.setAttribute('data-theme', setTheme);
    
        localStorage.setItem('theme', setTheme);//deja que se guarde el tema que seleccionaste sin que se reinicie en el original
    }
    

    swictherTheme.addEventListener('click', toggleTheme); //cambia entre oscuro y claro

});