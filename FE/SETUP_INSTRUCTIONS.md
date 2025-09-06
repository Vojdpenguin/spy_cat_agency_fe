# Налаштування Node.js в PyCharm для Spy Cat Agency Frontend

## Варіант 1: Налаштування Node.js в PyCharm

### Крок 1: Перевірте налаштування Node.js в PyCharm
1. Відкрийте **File → Settings** (або **Ctrl+Alt+S**)
2. Перейдіть до **Languages & Frameworks → Node.js and NPM**
3. Перевірте поле **Node interpreter**:
   - Якщо воно порожнє, натисніть на іконку папки
   - Знайдіть `node.exe` у одній з цих папок:
     - `C:\Program Files\nodejs\node.exe`
     - `C:\Program Files (x86)\nodejs\node.exe`
     - `%USERPROFILE%\AppData\Roaming\npm\node.exe`
     - `%LOCALAPPDATA%\Programs\nodejs\node.exe`

### Крок 2: Налаштуйте Package manager
1. У тому ж вікні налаштувань перевірте поле **Package manager**
2. Воно має вказувати на `npm` (зазвичай знаходиться поруч з node.exe)

### Крок 3: Використайте PyCharm Terminal
1. Відкрийте **View → Tool Windows → Terminal** (або **Alt+F12**)
2. У терміналі PyCharm виконайте:
   ```bash
   npm install
   npm run dev
   ```

## Варіант 2: Використання Windows Command Prompt

### Якщо PyCharm не може знайти Node.js:

1. **Відкрийте Command Prompt як адміністратор**
2. **Перейдіть до папки проекту:**
   ```cmd
   cd C:\Users\igorm\PycharmProjects\spy_cat_agency\FE
   ```

3. **Знайдіть Node.js вручну:**
   ```cmd
   dir "C:\Program Files\nodejs\node.exe"
   dir "C:\Program Files (x86)\nodejs\node.exe"
   ```

4. **Якщо знайшли, додайте до PATH тимчасово:**
   ```cmd
   set PATH=C:\Program Files\nodejs;%PATH%
   ```

5. **Встановіть залежності:**
   ```cmd
   npm install
   ```

6. **Запустіть сервер розробки:**
   ```cmd
   npm run dev
   ```

## Варіант 3: Створення Run Configuration в PyCharm

### Налаштування npm scripts в PyCharm:

1. **Відкрийте Run/Debug Configurations:**
   - **Run → Edit Configurations...**

2. **Додайте нову npm конфігурацію:**
   - Натисніть **+** → **npm**
   - **Name:** `Install Dependencies`
   - **Command:** `install`
   - **Scripts:** залиште порожнім
   - **Node interpreter:** виберіть ваш node.exe
   - **Package manager:** виберіть npm

3. **Створіть ще одну конфігурацію для dev server:**
   - **Name:** `Start Dev Server`
   - **Command:** `run`
   - **Scripts:** `dev`

4. **Запустіть конфігурації:**
   - Спочатку `Install Dependencies`
   - Потім `Start Dev Server`

## Варіант 4: Перевстановлення Node.js

### Якщо нічого не працює:

1. **Завантажте Node.js з офіційного сайту:**
   - Перейдіть на https://nodejs.org/
   - Завантажте LTS версію для Windows
   - **ВАЖЛИВО:** При встановленні поставте галочку "Add to PATH"

2. **Перезапустіть PyCharm** після встановлення

3. **Перевірте в Command Prompt:**
   ```cmd
   node --version
   npm --version
   ```

## Перевірка роботи

Після успішного налаштування:

1. **Встановіть залежності:**
   ```bash
   npm install
   ```

2. **Запустіть сервер розробки:**
   ```bash
   npm run dev
   ```

3. **Відкрийте браузер:**
   - Перейдіть на http://localhost:3000
   - Ви маєте побачити Spy Cat Agency Dashboard

4. **Переконайтеся, що бекенд працює:**
   - Бекенд має працювати на http://localhost:8000
   - Інакше фронтенд не зможе отримати дані

## Troubleshooting

### Якщо виникають помилки:

- **"node is not recognized"** → Node.js не в PATH, використайте Варіант 2 або 4
- **"Cannot find module"** → Запустіть `npm install` ще раз
- **"Port 3000 is already in use"** → Закрийте інші Next.js проекти або використайте інший порт
- **API помилки** → Перевірте, що бекенд працює на localhost:8000

### Корисні команди:

```bash
# Перевірка версій
node --version
npm --version

# Очищення кешу npm
npm cache clean --force

# Видалення node_modules та перевстановлення
rmdir /s node_modules
npm install

# Запуск на іншому порті
npm run dev -- -p 3001
```
