const questions = [
    {
        question: 'O que e computador?',
        answers: [
            {id:1, text: 'Um tipo de televisao', isCorrect: false},
            {id:2, text: 'Um aparelho para tocar musica', isCorrect: false},
            {id:3, text: 'Uma maquina electronica que processa informacoes', isCorrect: true},
            {id:4, text: 'Um telefone fixo', isCorrect: false}
        ]
    },
    {
        question: 'Qual destes considera-se um dispositivo de entrada?',
        answers: [
            {id:1, text: 'Monitor', isCorrect: false},
            {id:2, text: 'Impressora', isCorrect: false},
            {id:3, text: 'Teclado', isCorrect: true},
            {id:4, text: 'Caixa de som', isCorrect: false}
        ]
    },
    {
        question: 'Qual programa usa-se para escrever textos?',
        answers: [
            {id:1, text: 'Word', isCorrect: true},
            {id:2, text: 'Excel', isCorrect: false},
            {id:3, text: 'PowerPoiont', isCorrect: false},
            {id:4, text: 'Paint', isCorrect: false}
        ]
    },
    {
        question: 'Para que serve o mouse?',
        answers: [
            {id:1, text: 'Digitar textos', isCorrect: false},
            {id:2, text: 'Apontar e clicar na tela', isCorrect: true},
            {id:3, text: 'Imprimir documentos', isCorrect: false},
            {id:4, text: 'Aumentar som', isCorrect: false}
        ]
    },
    {
        question: "O que significa 'ligar' o computador?",
        answers: [
            {id:1, text: 'Conectar a internet', isCorrect: false},
            {id:2, text: 'Abrir um programa', isCorrect: false},
            {id:3, text: 'Usar o teclado', isCorrect: false},
            {id:4, text: 'Colocar o computador em funcionamento', isCorrect: true}
        ]
    },
    {
        question: 'Qual programa usa-se para criar apresentacoes?',
        answers: [
            {id:1, text: 'WordPad', isCorrect: false},
            {id:2, text: 'Excel', isCorrect: false},
            {id:3, text: 'Bloco de notas', isCorrect: false},
            {id:4, text: 'PowerPoint', isCorrect: true}
        ]
    },
    {
        question: 'No word, para que serve o botao "B"?',
        answers: [
            {id:1, text: 'Apagar texto', isCorrect: false},
            {id:2, text: 'Sublinhado', isCorrect: false},
            {id:3, text: 'Negrito', isCorrect: true},
            {id:4, text: 'Italico', isCorrect: false}
        ]
    },
    {
        question: 'Que programa usa-se com mais frequencia para fazer calculos?',
        answers: [
            {id:1, text: 'Word', isCorrect: false},
            {id:2, text: 'Excel', isCorrect: true},
            {id:3, text: 'PowerPoint', isCorrect: false},
            {id:4, text: 'Paint', isCorrect: false}
        ]
    },
    {
        question: 'O que e uma pasta (folder)?',
        answers: [
            {id:1, text: 'Um programa', isCorrect: false},
            {id:2, text: 'Um tipo de virus', isCorrect: false},
            {id:3, text: 'Um hardware', isCorrect: false},
            {id:4, text: 'Um local para guardar arquivos', isCorrect: true}
        ]
    },
    {
        question: 'A extensao mais comum em arquivos do Word:',
        answers: [
            {id:1, text: '.jpg', isCorrect: false},
            {id:2, text: '.mp3', isCorrect: false},
            {id:3, text: '.docx', isCorrect: true},
            {id:4, text: '.exe', isCorrect: false}
        ]
    },
    {
        question: 'No Excel, o que e uma celula?',
        answers: [
            {id:1, text: 'A intercessao entre linha e coluna', isCorrect: true},
            {id:2, text: 'Um grafico', isCorrect: false},
            {id:3, text: 'Um arquivo', isCorrect: false},
            {id:4, text: 'Uma planilha inteira', isCorrect: false}
        ]
    },
    {
        question: 'Qual tecla apaga caracteres a esquerda?',
        answers: [
            {id:1, text: 'Enter', isCorrect: false},
            {id:2, text: 'Shift', isCorrect: false},
            {id:3, text: 'Delete', isCorrect: false},
            {id:4, text: 'Backspace', isCorrect: true}
        ]
    },
    {
        question: 'Para que serve o PowerPoint?',
        answers: [
            {id:1, text: 'Criar planilhas', isCorrect: false},
            {id:2, text: 'Criar textos longos', isCorrect: false},
            {id:3, text: 'Criar apresentacoes de slide', isCorrect: true},
            {id:4, text: 'Editar videos', isCorrect: false}
        ]
    },
    {
        question: 'Qual destas e uma unidade de armazenamento?',
        answers: [
            {id:1, text: 'RAM', isCorrect: false},
            {id:2, text: 'Monitor', isCorrect: false},
            {id:3, text: 'Disco rigido (HD)', isCorrect: true},
            {id:4, text: 'Teclado', isCorrect: false}
        ]
    },
    {
        question: 'Qual comando copia um texto?',
        answers: [
            {id:1, text: 'Ctrl + X', isCorrect: false},
            {id:2, text: 'Ctrl + C', isCorrect: true},
            {id:3, text: 'Ctrl + V', isCorrect: false},
            {id:4, text: 'Ctrl + Z', isCorrect: false}
        ]
    },
    {
        question: 'Qual funcao do Excel soma valores?',
        answers: [
            {id:1, text: 'MEDIA()', isCorrect: false},
            {id:2, text: 'SOMA()', isCorrect: true},
            {id:3, text: 'CONTAR()', isCorrect: false},
            {id:4, text: 'MAX()', isCorrect: false}
        ]
    },
    {
        question: 'O que significa "Salvar como"?',
        answers: [
            {id:1, text: 'Salvar com outro nome ou local', isCorrect: true},
            {id:2, text: 'Apagar arquivo', isCorrect: false},
            {id:3, text: 'Renomear sem salvar', isCorrect: false},
            {id:4, text: 'Fechar o programa', isCorrect: false}
        ]
    },
    {
        question: 'Qual formato e tipico de apresentacoes?',
        answers: [
            {id:1, text: '.xlsx', isCorrect: false},
            {id:2, text: '.docx', isCorrect: false},
            {id:3, text: '.pptx', isCorrect: true},
            {id:4, text: '.txt', isCorrect: false}
        ]
    },
    {
        question: 'O WordPad e:',
        answers: [
            {id:1, text: 'Mais avancado que o word', isCorrect: false},
            {id:2, text: 'Um sistema operacional', isCorrect: false},
            {id:3, text: 'Um programa de planilhas', isCorrect: false},
            {id:4, text: 'Um editor simples de texto', isCorrect: true}
        ]
    },
    {
        question: 'O que e software?',
        answers: [
            {id:1, text: 'A parte fisica do computador', isCorrect: false},
            {id:2, text: 'Programas e aplicacoes', isCorrect: true},
            {id:3, text: 'Teclado e mouse', isCorrect: false},
            {id:4, text: 'Cabos e conexoes', isCorrect: false}
        ]
    }
];

const setLocalStorage = () => {
    localStorage.setItem('quizDb', JSON.stringify(questions));
}


setLocalStorage()