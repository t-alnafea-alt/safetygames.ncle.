// JavaScript for Fire Safety Game

document.addEventListener('DOMContentLoaded', function() {
    // Game elements
    const startGameBtn = document.getElementById('start-game');
    const startGameBtnEn = document.getElementById('start-game-en');
    const gameArea = document.getElementById('game-area');
    const gameResult = document.getElementById('game-result');
    const scoreElement = document.getElementById('score');
    const totalElement = document.getElementById('total');
    const scoreElementEn = document.getElementById('score-en');
    const totalElementEn = document.getElementById('total-en');
    const resultMessage = document.getElementById('result-message');
    const resultMessageEn = document.getElementById('result-message-en');
    const playAgainBtn = document.getElementById('play-again');
    const playAgainBtnEn = document.getElementById('play-again-en');
    
    // Game variables
    let currentScenario = 0;
    let score = 0;
    let scenarios = [];
    
    // Define scenarios in both Arabic and English
    const scenariosAr = [
        {
            title: "حريق في المطبخ",
            description: "أنت في المطبخ وتلاحظ اشتعال النار في مقلاة على الموقد. ماذا تفعل؟",
            image: "../assets/images/kitchen-fire.svg",
            options: [
                { text: "صب الماء على المقلاة لإطفاء النار", correct: false, feedback: "خطأ! صب الماء على حريق الزيت يمكن أن يؤدي إلى انتشار النار بشكل أكبر." },
                { text: "استخدم غطاء المقلاة أو بطانية حريق لخنق النار", correct: true, feedback: "صحيح! تغطية النار يقطع الأكسجين ويساعد على إطفائها." },
                { text: "حاول حمل المقلاة ونقلها إلى الحوض", correct: false, feedback: "خطأ! حمل المقلاة المشتعلة خطير ويمكن أن يؤدي إلى انتشار النار أو إصابتك بحروق." },
                { text: "اترك المطبخ واهرب", correct: false, feedback: "خطأ! يجب محاولة إطفاء الحريق الصغير إذا كان ذلك آمنًا، أو إغلاق باب المطبخ عند المغادرة لمنع انتشار النار." }
            ]
        },
        {
            title: "إنذار الحريق",
            description: "أنت في الفصل وتسمع إنذار الحريق. ماذا يجب أن تفعل؟",
            image: "../assets/images/fire-alarm.svg",
            options: [
                { text: "تجاهل الإنذار لأنه قد يكون تدريبًا", correct: false, feedback: "خطأ! يجب التعامل مع كل إنذار حريق على أنه حقيقي." },
                { text: "جمع أغراضك الشخصية قبل المغادرة", correct: false, feedback: "خطأ! لا تضيع الوقت في جمع الأغراض الشخصية أثناء إنذار الحريق." },
                { text: "اتبع تعليمات المعلم والتزم بخطة الإخلاء", correct: true, feedback: "صحيح! اتباع خطة الإخلاء والتعليمات هو الإجراء الصحيح." },
                { text: "ابحث عن مصدر الحريق لمحاولة إطفائه", correct: false, feedback: "خطأ! مهمتك هي إخلاء المبنى بأمان، وليس البحث عن الحريق أو محاولة إطفائه." }
            ]
        },
        {
            title: "طفاية الحريق",
            description: "تحتاج لاستخدام طفاية الحريق. ما هي الطريقة الصحيحة لاستخدامها؟",
            image: "../assets/images/fire-extinguisher.svg",
            options: [
                { text: "وجه الطفاية مباشرة إلى اللهب العلوي", correct: false, feedback: "خطأ! توجيه الطفاية إلى اللهب العلوي لن يكون فعالًا في إطفاء الحريق." },
                { text: "اضغط على المقبض وحرك الفوهة بشكل عشوائي", correct: false, feedback: "خطأ! الحركة العشوائية ليست فعالة وقد تؤدي إلى انتشار النار." },
                { text: "استخدم طريقة PASS: اسحب مسمار الأمان، وجه الفوهة لقاعدة النار، اضغط على المقبض، انشر المادة المطفئة بحركة كنس", correct: true, feedback: "صحيح! طريقة PASS هي الطريقة الصحيحة لاستخدام طفاية الحريق." },
                { text: "قف قريبًا جدًا من النار لضمان فعالية الطفاية", correct: false, feedback: "خطأ! الوقوف قريبًا جدًا من النار يعرضك للخطر." }
            ]
        },
        {
            title: "الدخان في الغرفة",
            description: "دخلت إلى غرفة مليئة بالدخان. ما هو الإجراء الصحيح؟",
            image: "../assets/images/smoke-room.svg",
            options: [
                { text: "انزل إلى الأرض واحبو تحت الدخان نحو المخرج", correct: true, feedback: "صحيح! الهواء يكون أنقى بالقرب من الأرض، والحبو يساعدك على تجنب استنشاق الدخان." },
                { text: "اركض بسرعة عبر الغرفة للوصول إلى المخرج", correct: false, feedback: "خطأ! الركض يجعلك تستنشق المزيد من الدخان وقد لا ترى المخرج بوضوح." },
                { text: "افتح النوافذ لتهوية الغرفة", correct: false, feedback: "خطأ! فتح النوافذ قد يزيد من تدفق الهواء ويؤدي إلى انتشار الحريق بشكل أسرع." },
                { text: "ابق في مكانك وانتظر المساعدة", correct: false, feedback: "خطأ! إذا كان هناك طريق آمن للخروج، فيجب عليك محاولة الخروج من الغرفة." }
            ]
        },
        {
            title: "ملابس مشتعلة",
            description: "اشتعلت النار في ملابس أحد زملائك. ماذا يجب أن تفعل لمساعدته؟",
            image: "../assets/images/clothes-fire.svg",
            options: [
                { text: "اطلب منه الركض للحصول على المساعدة", correct: false, feedback: "خطأ! الركض سيزيد من اشتعال النار بسبب الهواء." },
                { text: "صب الماء عليه لإطفاء النار", correct: false, feedback: "خطأ! بعض المواد قد تتفاعل مع الماء، والماء قد لا يكون متاحًا بسرعة." },
                { text: "اطلب منه التوقف، الاستلقاء على الأرض، والتدحرج لإطفاء النار", correct: true, feedback: "صحيح! قاعدة 'قف، استلق، تدحرج' (Stop, Drop, and Roll) هي الطريقة الصحيحة لإطفاء النار في الملابس." },
                { text: "حاول نزع الملابس المشتعلة عنه", correct: false, feedback: "خطأ! محاولة نزع الملابس قد تنشر النار وتسبب المزيد من الإصابات." }
            ]
        }
    ];
    
    const scenariosEn = [
        {
            title: "Kitchen Fire",
            description: "You are in the kitchen and notice a fire in a pan on the stove. What do you do?",
            image: "../assets/images/kitchen-fire.svg",
            options: [
                { text: "Pour water on the pan to extinguish the fire", correct: false, feedback: "Wrong! Pouring water on an oil fire can cause the fire to spread more." },
                { text: "Use the pan lid or a fire blanket to smother the fire", correct: true, feedback: "Correct! Covering the fire cuts off oxygen and helps extinguish it." },
                { text: "Try to carry the pan to the sink", correct: false, feedback: "Wrong! Carrying a burning pan is dangerous and can cause the fire to spread or burn you." },
                { text: "Leave the kitchen and run away", correct: false, feedback: "Wrong! You should try to extinguish a small fire if it's safe, or close the kitchen door when leaving to prevent the fire from spreading." }
            ]
        },
        {
            title: "Fire Alarm",
            description: "You are in class and hear the fire alarm. What should you do?",
            image: "../assets/images/fire-alarm.svg",
            options: [
                { text: "Ignore the alarm as it might be a drill", correct: false, feedback: "Wrong! Every fire alarm should be treated as real." },
                { text: "Gather your personal belongings before leaving", correct: false, feedback: "Wrong! Don't waste time gathering personal items during a fire alarm." },
                { text: "Follow the teacher's instructions and evacuation plan", correct: true, feedback: "Correct! Following the evacuation plan and instructions is the right procedure." },
                { text: "Look for the source of the fire to try to extinguish it", correct: false, feedback: "Wrong! Your task is to safely evacuate the building, not to search for the fire or try to extinguish it." }
            ]
        },
        {
            title: "Fire Extinguisher",
            description: "You need to use a fire extinguisher. What is the correct way to use it?",
            image: "../assets/images/fire-extinguisher.svg",
            options: [
                { text: "Aim the extinguisher directly at the upper flames", correct: false, feedback: "Wrong! Aiming the extinguisher at the upper flames will not be effective in extinguishing the fire." },
                { text: "Press the handle and move the nozzle randomly", correct: false, feedback: "Wrong! Random movement is not effective and may cause the fire to spread." },
                { text: "Use the PASS method: Pull the pin, Aim at the base of the fire, Squeeze the handle, Sweep from side to side", correct: true, feedback: "Correct! The PASS method is the correct way to use a fire extinguisher." },
                { text: "Stand very close to the fire to ensure the extinguisher's effectiveness", correct: false, feedback: "Wrong! Standing too close to the fire puts you in danger." }
            ]
        },
        {
            title: "Smoke in the Room",
            description: "You entered a room filled with smoke. What is the correct procedure?",
            image: "../assets/images/smoke-room.svg",
            options: [
                { text: "Get down to the floor and crawl under the smoke towards the exit", correct: true, feedback: "Correct! The air is cleaner near the floor, and crawling helps you avoid inhaling smoke." },
                { text: "Run quickly through the room to reach the exit", correct: false, feedback: "Wrong! Running makes you inhale more smoke and you may not see the exit clearly." },
                { text: "Open windows to ventilate the room", correct: false, feedback: "Wrong! Opening windows may increase airflow and cause the fire to spread faster." },
                { text: "Stay in place and wait for help", correct: false, feedback: "Wrong! If there is a safe way out, you should try to exit the room." }
            ]
        },
        {
            title: "Clothes on Fire",
            description: "One of your classmates' clothes caught fire. What should you do to help?",
            image: "../assets/images/clothes-fire.svg",
            options: [
                { text: "Tell them to run for help", correct: false, feedback: "Wrong! Running will increase the fire due to air flow." },
                { text: "Pour water on them to extinguish the fire", correct: false, feedback: "Wrong! Some materials may react with water, and water may not be readily available." },
                { text: "Tell them to stop, drop to the ground, and roll to extinguish the fire", correct: true, feedback: "Correct! The 'Stop, Drop, and Roll' rule is the correct way to extinguish fire on clothes." },
                { text: "Try to remove the burning clothes", correct: false, feedback: "Wrong! Trying to remove clothes may spread the fire and cause more injuries." }
            ]
        }
    ];
    
    // Start game event listeners
    startGameBtn.addEventListener('click', startGame);
    startGameBtnEn.addEventListener('click', startGame);
    playAgainBtn.addEventListener('click', startGame);
    playAgainBtnEn.addEventListener('click', startGame);
    
    // Start the game
    function startGame() {
        // Reset game variables
        currentScenario = 0;
        score = 0;
        
        // Set scenarios based on language
        scenarios = document.documentElement.lang === 'en' ? scenariosEn : scenariosAr;
        
        // Show game area, hide result
        gameArea.style.display = 'block';
        gameResult.style.display = 'none';
        
        // Load first scenario
        loadScenario();
    }
    
    // Load scenario
    function loadScenario() {
        // Clear previous content
        gameArea.innerHTML = '';
        
        if (currentScenario < scenarios.length) {
            const scenario = scenarios[currentScenario];
            
            // Create scenario elements
            const scenarioCard = document.createElement('div');
            scenarioCard.className = 'scenario-card';
            
            scenarioCard.innerHTML = `
                <h3>${scenario.title}</h3>
                <img src="${scenario.image}" alt="${scenario.title}" class="scenario-image">
                <p class="scenario-description">${scenario.description}</p>
                <div class="options-container" id="options-container"></div>
                <div class="feedback" id="feedback" style="display: none;"></div>
                <div class="navigation-buttons">
                    <button id="prev-btn" class="nav-btn">${document.documentElement.lang === 'en' ? 'Previous' : 'السابق'}</button>
                    <button id="next-btn" class="nav-btn" disabled>${document.documentElement.lang === 'en' ? 'Next' : 'التالي'}</button>
                </div>
            `;
            
            gameArea.appendChild(scenarioCard);
            
            // Add options
            const optionsContainer = document.getElementById('options-container');
            scenario.options.forEach((option, index) => {
                const optionBtn = document.createElement('button');
                optionBtn.className = 'option-btn';
                optionBtn.textContent = option.text;
                optionBtn.dataset.index = index;
                optionBtn.addEventListener('click', () => selectOption(index));
                optionsContainer.appendChild(optionBtn);
            });
            
            // Navigation buttons
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            
            prevBtn.addEventListener('click', previousScenario);
            nextBtn.addEventListener('click', nextScenario);
            
            // Disable previous button on first scenario
            prevBtn.disabled = currentScenario === 0;
        } else {
            // End of game, show results
            showResults();
        }
    }
    
    // Select option
    function selectOption(index) {
        const scenario = scenarios[currentScenario];
        const option = scenario.options[index];
        const optionBtns = document.querySelectorAll('.option-btn');
        const feedback = document.getElementById('feedback');
        const nextBtn = document.getElementById('next-btn');
        
        // Disable all options after selection
        optionBtns.forEach(btn => {
            btn.disabled = true;
            
            // Highlight correct and incorrect options
            if (parseInt(btn.dataset.index) === index) {
                btn.classList.add(option.correct ? 'correct' : 'incorrect');
            } else if (scenario.options[parseInt(btn.dataset.index)].correct) {
                btn.classList.add('correct');
            }
        });
        
        // Show feedback
        feedback.textContent = option.feedback;
        feedback.className = `feedback ${option.correct ? 'correct' : 'incorrect'}`;
        feedback.style.display = 'block';
        
        // Update score if correct
        if (option.correct) {
            score++;
        }
        
        // Enable next button
        nextBtn.disabled = false;
    }
    
    // Next scenario
    function nextScenario() {
        currentScenario++;
        loadScenario();
    }
    
    // Previous scenario
    function previousScenario() {
        if (currentScenario > 0) {
            currentScenario--;
            loadScenario();
        }
    }
    
    // Show results
    function showResults() {
        // Hide game area, show result
        gameArea.style.display = 'none';
        gameResult.style.display = 'block';
        
        // Update score display
        scoreElement.textContent = score;
        totalElement.textContent = scenarios.length;
        scoreElementEn.textContent = score;
        totalElementEn.textContent = scenarios.length;
        
        // Calculate percentage
        const percentage = (score / scenarios.length) * 100;
        
        // Set result message based on score
        let messageAr, messageEn, resultClass;
        
        if (percentage >= 80) {
            messageAr = "ممتاز! لديك فهم جيد جدًا لإجراءات السلامة من الحرائق. استمر في الحفاظ على هذه المعرفة وشاركها مع الآخرين.";
            messageEn = "Excellent! You have a very good understanding of fire safety procedures. Keep maintaining this knowledge and share it with others.";
            resultClass = 'excellent';
        } else if (percentage >= 60) {
            messageAr = "جيد! لديك معرفة جيدة بإجراءات السلامة من الحرائق، ولكن هناك مجال للتحسين. راجع النصائح أدناه لتعزيز معرفتك.";
            messageEn = "Good! You have a good knowledge of fire safety procedures, but there is room for improvement. Review the tips below to enhance your knowledge.";
            resultClass = 'good';
        } else {
            messageAr = "تحتاج إلى تحسين! يجب عليك مراجعة إجراءات السلامة من الحرائق بشكل أكبر. اقرأ النصائح أدناه وحاول مرة أخرى.";
            messageEn = "Needs improvement! You should review fire safety procedures more. Read the tips below and try again.";
            resultClass = 'needs-improvement';
        }
        
        // Update result message
        resultMessage.textContent = messageAr;
        resultMessage.className = `result-message ar ${resultClass}`;
        resultMessageEn.textContent = messageEn;
        resultMessageEn.className = `result-message en ${resultClass}`;
    }
});

// Create placeholder SVG images for scenarios
document.addEventListener('DOMContentLoaded', function() {
    // Create SVG images for scenarios if they don't exist
    createPlaceholderSVG('kitchen-fire', 'Kitchen Fire');
    createPlaceholderSVG('fire-alarm', 'Fire Alarm');
    createPlaceholderSVG('fire-extinguisher', 'Fire Extinguisher');
    createPlaceholderSVG('smoke-room', 'Smoke in Room');
    createPlaceholderSVG('clothes-fire', 'Clothes on Fire');
});

// Function to create placeholder SVG images
function createPlaceholderSVG(name, title) {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#f5f5f5" rx="10" ry="10"/>
        <text x="200" y="150" font-family="Arial" font-size="24" fill="#666" text-anchor="middle">${title}</text>
        <text x="200" y="180" font-family="Arial" font-size="16" fill="#999" text-anchor="middle">Placeholder Image</text>
    </svg>`;
    
    // Create directory if it doesn't exist
    const directory = '../assets/images/';
    const filePath = `${directory}${name}.svg`;
    
    // In a real environment, we would save the file here
    // For this example, we'll just log that we would create it
    console.log(`Would create SVG file: ${filePath}`);
}