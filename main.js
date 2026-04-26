// Подключаем Electron для создания окна
const { app, BrowserWindow } = require('electron');

// Подключаем child_process для запуска Python
const { spawn } = require('child_process');

// Переменная для хранения Python процесса
let pythonProcess;

// Переменная для хранения окна Electron
let mainWindow;

// Функция создания главного окна
function createWindow() {
    // Создаем окно 800x600 пикселей
    mainWindow = new BrowserWindow({ width: 1920, height: 1080 });
    
    // Загружаем сайт с локального сервера Python
    mainWindow.loadURL('http://localhost:8000');
}

// Функция запуска Python сервера
function startPython() {
    // Запускаем python с файлом main.py
    pythonProcess = spawn('python', ['main.py']);
    
    // Ждем 2 секунды пока сервер запустится
    setTimeout(() => {
        createWindow(); // Создаем окно Electron
    }, 2000);
}

// Когда Electron готов - запускаем Python сервер
app.whenReady().then(() => {
    startPython();
});

// Когда закрываем все окна - убиваем Python процесс
app.on('window-all-closed', () => {
    if (pythonProcess) pythonProcess.kill(); // Останавливаем Python
    app.quit(); // Закрываем Electron
});


