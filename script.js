const selectors = document.querySelectorAll('.selector-item');
const display = document.querySelector('.dots-display');

// Criar as linhas de bolinhas para cada seletor
selectors.forEach(() => {
    const row = document.createElement('div');
    row.className = 'dots-row';
    for (let i = 0; i < 6; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        row.appendChild(dot);
    }
    display.appendChild(row);
});

const rows = document.querySelectorAll('.dots-row');

selectors.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        const rule = item.getAttribute('data-rule');
        const dots = rows[index].querySelectorAll('.dot');
        
        // Resetar linha
        dots.forEach(d => d.classList.remove('highlight'));

        // Aplicar lógica de destaque baseada no seletor
        dots.forEach((dot, i) => {
            const n = i + 1; // nth-child começa em 1
            let isMatch = false;

            switch(rule) {
                case 'first-child': isMatch = (n === 1); break;
                case 'last-child': isMatch = (n === 6); break;
                case 'nth-child-2': isMatch = (n === 2); break;
                case 'nth-child-odd': isMatch = (n % 2 !== 0); break;
                case 'nth-child-even': isMatch = (n % 2 === 0); break;
                case 'nth-child-n2': isMatch = (n >= 2); break;
                case 'nth-child-2n': isMatch = (n % 2 === 0); break;
                case 'nth-child-2n2': isMatch = (n % 2 === 0); break; // 2, 4, 6
                case 'nth-child-2n-2': isMatch = (n === 2 || n === 4 || n === 6); break;
            }

            if (isMatch) dot.classList.add('highlight');
        });
    });

    // Limpar ao tirar o mouse (opcional, para ficar igual ao estado estático do print)
    item.addEventListener('mouseleave', () => {
        // Se quiser que o destaque permaneça, comente a linha abaixo
        // rows[index].querySelectorAll('.dot').forEach(d => d.classList.remove('highlight'));
    });
});

// Forçar o estado inicial do print (:nth-child(2) ativo)
selectors[2].dispatchEvent(new Event('mouseenter'));
