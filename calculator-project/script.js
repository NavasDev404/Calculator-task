document.addEventListener('DOMContentLoaded', () => {
    // 1. Create the H1 title with id="title"
    const title = document.createElement('h1');
    title.id = 'title';
    title.textContent = 'DOM Calculator';
    document.body.appendChild(title);

    // 2. Create the P description with id="description"
    const description = document.createElement('p');
    description.id = 'description';
    description.textContent = 'A simple calculator built with HTML, CSS, and JavaScript using DOM manipulation.';
    document.body.appendChild(description);

    // Main calculator container
    const calculatorContainer = document.createElement('div');
    calculatorContainer.className = 'calculator container p-4 mt-4';
    document.body.appendChild(calculatorContainer);

    // 3. Create the input display with id="result"
    const display = document.createElement('input');
    display.id = 'result';
    display.type = 'text';
    display.className = 'form-control text-end fs-1 mb-3';
    display.setAttribute('readonly', true);
    display.value = '0';
    calculatorContainer.appendChild(display);

    // Buttons grid
    const buttonGrid = document.createElement('div');
    buttonGrid.className = 'row row-cols-4 g-2';
    calculatorContainer.appendChild(buttonGrid);

    // 4. Create all button elements with their required IDs
    const buttons = [
        { text: 'C', id: 'clear' },
        { text: '/', id: 'divide' },
        { text: '*', id: 'multiply' },
        { text: '-', id: 'subtract' },
        { text: '7', id: '7' },
        { text: '8', id: '8' },
        { text: '9', id: '9' },
        { text: '+', id: 'add' },
        { text: '4', id: '4' },
        { text: '5', id: '5' },
        { text: '6', id: '6' },
        { text: '0', id: '0' },
        { text: '1', id: '1' },
        { text: '2', id: '2' },
        { text: '3', id: '3' },
        { text: '.', id: 'dot' },
        { text: '=', id: 'equal' },
    ];

    buttons.forEach(btnInfo => {
        const col = document.createElement('div');
        col.className = 'col';

        const button = document.createElement('button');
        button.id = btnInfo.id;
        button.className = 'btn btn-lg w-100 btn-custom';
        button.textContent = btnInfo.text;

        if (['add', 'subtract', 'multiply', 'divide'].includes(btnInfo.id)) {
            button.classList.add('btn-operator');
        } else if (btnInfo.id === 'clear') {
            button.classList.add('btn-clear');
        } else if (btnInfo.id === 'equal') {
            button.classList.add('btn-equal');
        }

        button.addEventListener('click', () => handleInput(btnInfo.text));
        
        col.appendChild(button);
        buttonGrid.appendChild(col);
    });

    // Handle keyboard events
    document.addEventListener('keydown', (event) => {
        const key = event.key;
        if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.', 'Enter', 'Escape'].includes(key)) {
            event.preventDefault();
            if (key === 'Enter') {
                handleInput('=');
            } else if (key === 'Escape') {
                handleInput('C');
            } else {
                handleInput(key);
            }
        } else {
            alert("Only numbers are allowed");
        }
    });

    // Logic to handle button clicks and key presses
    let currentExpression = '';
    const handleInput = (value) => {
        if (value === 'C') {
            currentExpression = '';
            display.value = '0';
        } else if (value === '=') {
            try {
                // Using new Function() to safely evaluate the expression
                const result = new Function('return ' + currentExpression)();
                display.value = result;
                currentExpression = result.toString();
            } catch (error) {
                display.value = 'Error';
                currentExpression = '';
            }
        } else {
            currentExpression += value;
            display.value = currentExpression;
        }
    };
});