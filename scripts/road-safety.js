document.addEventListener('DOMContentLoaded', function() {
    // Game variables
    let currentScenario = 0;
    let score = 0;
    let totalScenarios = 0;
    let scenarios = [];
    
    // DOM Elements
    const startGameBtn = document.getElementById('start-game');
    const gameInstructions = document.querySelector('.game-instructions');
    const gameArea = document.querySelector('.game-area');
    const scenarioImage = document.querySelector('.scenario-image');
    const scenarioTitle = document.getElementById('scenario-title');
    const scenarioDescription = document.getElementById('scenario-description');
    const optionsList = document.getElementById('options-list');
    const feedback = document.querySelector('.feedback');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackText = document.getElementById('feedback-text');
    const nextBtn = document.getElementById('next-btn');
    const gameResults = document.querySelector('.game-results');
    const finalScore = document.getElementById('final-score');
    const scoreMessage = document.getElementById('score-message');
    const restartGameBtn = document.getElementById('restart-game');
    
    // Get current language
    function getCurrentLanguage() {
        return localStorage.getItem('language') || 'en';
    }
    
    // Define scenarios in both languages
    function initializeScenarios() {
        scenarios = [
            {
                id: 1,
                image: 'assets/images/crossing-road.svg',
                title: {
                    en: 'Crossing the Road',
                    ar: 'عبور الطريق'
                },
                description: {
                    en: 'You need to cross a busy road to get to school. What should you do?',
                    ar: 'تحتاج إلى عبور طريق مزدحم للوصول إلى المدرسة. ماذا يجب أن تفعل؟'
                },
                options: [
                    {
                        text: {
                            en: 'Run across quickly when there are fewer cars',
                            ar: 'اركض بسرعة عندما يكون هناك عدد أقل من السيارات'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Running across the road is dangerous even when there are fewer cars. Drivers may not see you or have time to stop.',
                            ar: 'غير صحيح. الركض عبر الطريق أمر خطير حتى عندما يكون هناك عدد أقل من السيارات. قد لا يراك السائقون أو لا يكون لديهم وقت للتوقف.'
                        }
                    },
                    {
                        text: {
                            en: 'Use a pedestrian crossing or traffic light',
                            ar: 'استخدم معبر المشاة أو إشارة المرور'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Always use pedestrian crossings or traffic lights when available. Look both ways before crossing, even at a crossing.',
                            ar: 'صحيح! استخدم دائمًا معابر المشاة أو إشارات المرور عندما تكون متاحة. انظر في كلا الاتجاهين قبل العبور، حتى عند المعبر.'
                        }
                    },
                    {
                        text: {
                            en: 'Cross from between parked cars',
                            ar: 'اعبر من بين السيارات المتوقفة'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Crossing from between parked cars is very dangerous. Drivers on the road cannot see you until you step out, giving them little time to react.',
                            ar: 'غير صحيح. العبور من بين السيارات المتوقفة أمر خطير للغاية. لا يمكن للسائقين على الطريق رؤيتك حتى تخرج، مما يعطيهم وقتًا قليلًا للتفاعل.'
                        }
                    }
                ]
            },
            {
                id: 2,
                image: 'assets/images/bicycle-safety.svg',
                title: {
                    en: 'Bicycle Safety',
                    ar: 'سلامة الدراجة الهوائية'
                },
                description: {
                    en: 'You are going to ride your bicycle to a friend\'s house. What safety equipment should you wear?',
                    ar: 'أنت ذاهب لركوب دراجتك الهوائية إلى منزل صديق. ما هي معدات السلامة التي يجب أن ترتديها؟'
                },
                options: [
                    {
                        text: {
                            en: 'Just comfortable clothes',
                            ar: 'ملابس مريحة فقط'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. While comfortable clothes are important, they are not enough to keep you safe while cycling.',
                            ar: 'غير صحيح. بينما الملابس المريحة مهمة، إلا أنها ليست كافية للحفاظ على سلامتك أثناء ركوب الدراجة.'
                        }
                    },
                    {
                        text: {
                            en: 'Helmet, bright clothing, and closed shoes',
                            ar: 'خوذة وملابس زاهية وأحذية مغلقة'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! A helmet protects your head in case of a fall, bright clothing makes you visible to drivers, and closed shoes protect your feet and prevent them from getting caught in the bicycle chain.',
                            ar: 'صحيح! الخوذة تحمي رأسك في حالة السقوط، والملابس الزاهية تجعلك مرئيًا للسائقين، والأحذية المغلقة تحمي قدميك وتمنعها من الانحشار في سلسلة الدراجة.'
                        }
                    },
                    {
                        text: {
                            en: 'Headphones to listen to music while riding',
                            ar: 'سماعات للاستماع إلى الموسيقى أثناء الركوب'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Wearing headphones while cycling is dangerous as it prevents you from hearing traffic sounds, car horns, or other warnings.',
                            ar: 'غير صحيح. ارتداء سماعات الرأس أثناء ركوب الدراجة أمر خطير لأنه يمنعك من سماع أصوات حركة المرور أو أبواق السيارات أو التحذيرات الأخرى.'
                        }
                    }
                ]
            },
            {
                id: 3,
                image: 'assets/images/car-safety.svg',
                title: {
                    en: 'Car Safety',
                    ar: 'سلامة السيارة'
                },
                description: {
                    en: 'You are going on a car trip with your family. What should you do as soon as you get in the car?',
                    ar: 'أنت ذاهب في رحلة بالسيارة مع عائلتك. ماذا يجب أن تفعل بمجرد دخولك السيارة؟'
                },
                options: [
                    {
                        text: {
                            en: 'Fasten your seatbelt',
                            ar: 'ربط حزام الأمان'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Always fasten your seatbelt as soon as you get in a car, even for short trips. Seatbelts save lives by preventing you from being thrown around or out of the car during an accident.',
                            ar: 'صحيح! اربط حزام الأمان دائمًا بمجرد دخولك السيارة، حتى للرحلات القصيرة. أحزمة الأمان تنقذ الأرواح من خلال منعك من الارتطام داخل السيارة أو الخروج منها أثناء الحادث.'
                        }
                    },
                    {
                        text: {
                            en: 'Turn on your favorite music',
                            ar: 'تشغيل الموسيقى المفضلة لديك'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. While music can make the trip more enjoyable, your first priority should be safety by fastening your seatbelt.',
                            ar: 'غير صحيح. بينما يمكن للموسيقى أن تجعل الرحلة أكثر متعة، يجب أن تكون أولويتك الأولى هي السلامة من خلال ربط حزام الأمان.'
                        }
                    },
                    {
                        text: {
                            en: 'Sit in the front seat if you\'re tall enough',
                            ar: 'الجلوس في المقعد الأمامي إذا كنت طويلًا بما يكفي'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. While sitting in the front seat might be allowed depending on your age and height, your first action should always be to fasten your seatbelt, regardless of where you sit.',
                            ar: 'غير صحيح. بينما قد يُسمح بالجلوس في المقعد الأمامي اعتمادًا على عمرك وطولك، يجب أن يكون إجراءك الأول دائمًا هو ربط حزام الأمان، بغض النظر عن مكان جلوسك.'
                        }
                    }
                ]
            },
            {
                id: 4,
                image: 'assets/images/school-bus.svg',
                title: {
                    en: 'School Bus Safety',
                    ar: 'سلامة حافلة المدرسة'
                },
                description: {
                    en: 'You are waiting for the school bus. Where should you stand?',
                    ar: 'أنت تنتظر حافلة المدرسة. أين يجب أن تقف؟'
                },
                options: [
                    {
                        text: {
                            en: 'On the curb, at least 3 steps back from the road',
                            ar: 'على الرصيف، على بعد 3 خطوات على الأقل من الطريق'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Standing on the curb at least 3 steps back from the road keeps you safe from passing traffic and gives the bus driver room to pull up to the curb.',
                            ar: 'صحيح! الوقوف على الرصيف على بعد 3 خطوات على الأقل من الطريق يحافظ على سلامتك من حركة المرور ويعطي سائق الحافلة مساحة للوصول إلى الرصيف.'
                        }
                    },
                    {
                        text: {
                            en: 'On the road so the bus driver can see you better',
                            ar: 'على الطريق حتى يتمكن سائق الحافلة من رؤيتك بشكل أفضل'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Standing on the road is very dangerous. Other vehicles might not see you, and you could be hit. Bus drivers are trained to look for students waiting on the curb.',
                            ar: 'غير صحيح. الوقوف على الطريق أمر خطير للغاية. قد لا تراك المركبات الأخرى، وقد تتعرض للاصطدام. يتم تدريب سائقي الحافلات على البحث عن الطلاب الذين ينتظرون على الرصيف.'
                        }
                    },
                    {
                        text: {
                            en: 'Run to the bus as soon as you see it coming',
                            ar: 'الركض إلى الحافلة بمجرد رؤيتها قادمة'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Running to the bus is dangerous. The driver or other vehicles might not see you, and you could trip and fall into the road. Wait for the bus to come to a complete stop before approaching it.',
                            ar: 'غير صحيح. الركض إلى الحافلة أمر خطير. قد لا يراك السائق أو المركبات الأخرى، وقد تتعثر وتسقط في الطريق. انتظر حتى تتوقف الحافلة تمامًا قبل الاقتراب منها.'
                        }
                    }
                ]
            },
            {
                id: 5,
                image: 'assets/images/traffic-lights.svg',
                title: {
                    en: 'Traffic Light Signals',
                    ar: 'إشارات المرور الضوئية'
                },
                description: {
                    en: 'You are at a pedestrian crossing with traffic lights. The pedestrian signal is red. What should you do?',
                    ar: 'أنت عند معبر المشاة مع إشارات المرور. إشارة المشاة حمراء. ماذا يجب أن تفعل؟'
                },
                options: [
                    {
                        text: {
                            en: 'Cross quickly if no cars are coming',
                            ar: 'اعبر بسرعة إذا لم تكن هناك سيارات قادمة'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. You should never cross when the pedestrian signal is red, even if you don\'t see any cars. Cars might be turning into your path or approaching quickly.',
                            ar: 'غير صحيح. يجب ألا تعبر أبدًا عندما تكون إشارة المشاة حمراء، حتى إذا لم تر أي سيارات. قد تكون السيارات تنعطف إلى مسارك أو تقترب بسرعة.'
                        }
                    },
                    {
                        text: {
                            en: 'Wait for the pedestrian signal to turn green',
                            ar: 'انتظر حتى تتحول إشارة المشاة إلى اللون الأخضر'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Always wait for the pedestrian signal to turn green before crossing. Even then, look both ways to make sure all vehicles have stopped.',
                            ar: 'صحيح! انتظر دائمًا حتى تتحول إشارة المشاة إلى اللون الأخضر قبل العبور. حتى في هذه الحالة، انظر في كلا الاتجاهين للتأكد من توقف جميع المركبات.'
                        }
                    },
                    {
                        text: {
                            en: 'Follow what other pedestrians are doing',
                            ar: 'اتبع ما يفعله المشاة الآخرون'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Never follow others who might be breaking safety rules. Other pedestrians might be taking dangerous risks by crossing against the signal.',
                            ar: 'غير صحيح. لا تتبع أبدًا الآخرين الذين قد يكسرون قواعد السلامة. قد يتخذ المشاة الآخرون مخاطر خطيرة من خلال العبور ضد الإشارة.'
                        }
                    }
                ]
            }
        ];
        
        totalScenarios = scenarios.length;
    }
    
    // Start the game
    function startGame() {
        initializeScenarios();
        gameInstructions.style.display = 'none';
        gameArea.style.display = 'block';
        gameResults.style.display = 'none';
        currentScenario = 0;
        score = 0;
        loadScenario();
    }
    
    // Load current scenario
    function loadScenario() {
        const scenario = scenarios[currentScenario];
        const currentLang = getCurrentLanguage();
        
        // Set scenario content
        scenarioTitle.textContent = scenario.title[currentLang];
        scenarioDescription.textContent = scenario.description[currentLang];
        
        // Set scenario image
        scenarioImage.innerHTML = `<img src="${scenario.image}" alt="${scenario.title[currentLang]}">`;
        
        // Clear previous options
        optionsList.innerHTML = '';
        
        // Add options
        scenario.options.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'option-btn';
            optionBtn.textContent = option.text[currentLang];
            optionBtn.dataset.index = index;
            optionBtn.addEventListener('click', () => selectOption(index));
            optionsList.appendChild(optionBtn);
        });
        
        // Hide feedback and next button
        feedback.style.display = 'none';
        nextBtn.style.display = 'none';
    }
    
    // Handle option selection
    function selectOption(index) {
        const scenario = scenarios[currentScenario];
        const selectedOption = scenario.options[index];
        const currentLang = getCurrentLanguage();
        
        // Disable all option buttons
        const optionBtns = document.querySelectorAll('.option-btn');
        optionBtns.forEach(btn => {
            btn.disabled = true;
            if (parseInt(btn.dataset.index) === index) {
                btn.classList.add(selectedOption.correct ? 'correct' : 'incorrect');
            }
        });
        
        // Show correct answer
        scenario.options.forEach((option, i) => {
            if (option.correct && i !== index) {
                optionBtns[i].classList.add('correct-answer');
            }
        });
        
        // Update score
        if (selectedOption.correct) {
            score++;
        }
        
        // Show feedback
        feedbackTitle.textContent = selectedOption.correct ? 
            (currentLang === 'en' ? 'Correct!' : 'صحيح!') : 
            (currentLang === 'en' ? 'Incorrect' : 'غير صحيح');
        feedbackText.textContent = selectedOption.feedback[currentLang];
        feedback.style.display = 'block';
        
        // Show next button or end game
        if (currentScenario < totalScenarios - 1) {
            nextBtn.style.display = 'block';
        } else {
            nextBtn.textContent = currentLang === 'en' ? 'See Results' : 'عرض النتائج';
            nextBtn.style.display = 'block';
        }
    }
    
    // Move to next scenario or end game
    function nextScenario() {
        currentScenario++;
        
        if (currentScenario < totalScenarios) {
            loadScenario();
        } else {
            endGame();
        }
    }
    
    // End the game and show results
    function endGame() {
        gameArea.style.display = 'none';
        gameResults.style.display = 'block';
        
        const currentLang = getCurrentLanguage();
        const percentage = (score / totalScenarios) * 100;
        
        finalScore.textContent = `${score}/${totalScenarios} (${percentage}%)`;
        
        // Set score message based on performance
        if (percentage === 100) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Excellent! You are a road safety expert!' : 
                'ممتاز! أنت خبير في سلامة الطرق!';
        } else if (percentage >= 80) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Great job! You have good knowledge of road safety.' : 
                'عمل رائع! لديك معرفة جيدة بسلامة الطرق.';
        } else if (percentage >= 60) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Good effort! Consider reviewing some road safety rules.' : 
                'مجهود جيد! فكر في مراجعة بعض قواعد سلامة الطرق.';
        } else {
            scoreMessage.textContent = currentLang === 'en' ? 
                'You need more practice with road safety rules. Try again!' : 
                'تحتاج إلى مزيد من الممارسة مع قواعد سلامة الطرق. حاول مرة أخرى!';
        }
    }
    
    // Event listeners
    startGameBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', nextScenario);
    restartGameBtn.addEventListener('click', startGame);
});