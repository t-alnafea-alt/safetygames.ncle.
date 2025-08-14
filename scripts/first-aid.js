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
                image: '../assets/images/bleeding-cut.svg',
                title: {
                    en: 'Bleeding Cut',
                    ar: 'جرح ينزف'
                },
                description: {
                    en: 'A classmate has cut their hand while using scissors in art class. The cut is bleeding moderately.',
                    ar: 'أصاب زميلك في الفصل يده أثناء استخدام المقص في حصة الفنية. الجرح ينزف بشكل متوسط.'
                },
                options: [
                    {
                        text: {
                            en: 'Apply direct pressure with a clean cloth or bandage',
                            ar: 'الضغط المباشر على الجرح باستخدام قطعة قماش نظيفة أو ضمادة'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Applying direct pressure with a clean cloth is the first step to control bleeding. Keep pressure for at least 15 minutes.',
                            ar: 'صحيح! الضغط المباشر باستخدام قطعة قماش نظيفة هي الخطوة الأولى للسيطرة على النزيف. استمر في الضغط لمدة 15 دقيقة على الأقل.'
                        }
                    },
                    {
                        text: {
                            en: 'Rinse the wound under warm water',
                            ar: 'شطف الجرح تحت الماء الدافئ'
                        },
                        correct: false,
                        feedback: {
                            en: 'Not the best first action. While cleaning is important, controlling bleeding should be your priority. Apply direct pressure first.',
                            ar: 'ليس الإجراء الأول الأفضل. بينما التنظيف مهم، إلا أن السيطرة على النزيف يجب أن تكون أولويتك. قم بالضغط المباشر أولاً.'
                        }
                    },
                    {
                        text: {
                            en: 'Apply a tourniquet above the wound',
                            ar: 'وضع رباط ضاغط فوق الجرح'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Tourniquets are only used for severe, life-threatening bleeding that cannot be controlled with direct pressure. This is excessive for a moderate cut.',
                            ar: 'غير صحيح. الأربطة الضاغطة تستخدم فقط للنزيف الشديد المهدد للحياة الذي لا يمكن السيطرة عليه بالضغط المباشر. هذا مبالغ فيه لجرح متوسط.'
                        }
                    }
                ]
            },
            {
                id: 2,
                image: '../assets/images/choking.svg',
                title: {
                    en: 'Choking',
                    ar: 'الاختناق'
                },
                description: {
                    en: 'During lunch, a student is coughing forcefully and holding their throat. They cannot speak or make sounds.',
                    ar: 'أثناء الغداء، طالب يسعل بقوة ويمسك برقبته. لا يستطيع التحدث أو إصدار أصوات.'
                },
                options: [
                    {
                        text: {
                            en: 'Give them water to drink',
                            ar: 'إعطاؤه ماء للشرب'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Never give water to someone who is choking as it can make the situation worse.',
                            ar: 'غير صحيح. لا تعطِ أبدًا الماء لشخص يختنق لأنه قد يجعل الوضع أسوأ.'
                        }
                    },
                    {
                        text: {
                            en: 'Perform abdominal thrusts (Heimlich maneuver)',
                            ar: 'القيام بضغطات البطن (مناورة هايمليش)'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! The Heimlich maneuver is the appropriate response for someone who is choking and cannot cough, speak, or breathe.',
                            ar: 'صحيح! مناورة هايمليش هي الاستجابة المناسبة لشخص يختنق ولا يستطيع السعال أو التحدث أو التنفس.'
                        }
                    },
                    {
                        text: {
                            en: 'Pat them on the back gently',
                            ar: 'الربت على ظهره بلطف'
                        },
                        correct: false,
                        feedback: {
                            en: 'Not the best action. For severe choking where the person cannot speak, firm back blows alternated with abdominal thrusts are recommended, not gentle pats.',
                            ar: 'ليس الإجراء الأفضل. للاختناق الشديد حيث لا يستطيع الشخص التحدث، يوصى بضربات الظهر القوية بالتناوب مع ضغطات البطن، وليس الربت اللطيف.'
                        }
                    }
                ]
            },
            {
                id: 3,
                image: '../assets/images/burn.svg',
                title: {
                    en: 'Minor Burn',
                    ar: 'حرق بسيط'
                },
                description: {
                    en: 'A student accidentally touched a hot beaker in science lab and has a small, red burn on their finger.',
                    ar: 'لمس طالب عن طريق الخطأ دورقًا ساخنًا في مختبر العلوم ولديه حرق صغير أحمر على إصبعه.'
                },
                options: [
                    {
                        text: {
                            en: 'Apply ice directly to the burn',
                            ar: 'وضع الثلج مباشرة على الحرق'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Ice can damage the skin tissue further. Never apply ice directly to a burn.',
                            ar: 'غير صحيح. يمكن أن يتسبب الثلج في تلف أنسجة الجلد بشكل أكبر. لا تضع الثلج مباشرة على الحرق أبدًا.'
                        }
                    },
                    {
                        text: {
                            en: 'Apply butter or oil to soothe the burn',
                            ar: 'وضع الزبدة أو الزيت لتهدئة الحرق'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Never apply butter, oil, or ointments to burns as they can trap heat and cause infection.',
                            ar: 'غير صحيح. لا تضع أبدًا الزبدة أو الزيت أو المراهم على الحروق لأنها قد تحبس الحرارة وتسبب العدوى.'
                        }
                    },
                    {
                        text: {
                            en: 'Cool the burn with cool (not cold) running water for 10-15 minutes',
                            ar: 'تبريد الحرق بماء جارٍ بارد (وليس مثلج) لمدة 10-15 دقيقة'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Cool running water for 10-15 minutes is the best first aid for minor burns. It helps reduce pain and prevent further tissue damage.',
                            ar: 'صحيح! الماء الجاري البارد لمدة 10-15 دقيقة هو أفضل إسعاف أولي للحروق البسيطة. يساعد على تقليل الألم ومنع المزيد من تلف الأنسجة.'
                        }
                    }
                ]
            },
            {
                id: 4,
                image: '../assets/images/sprained-ankle.svg',
                title: {
                    en: 'Sprained Ankle',
                    ar: 'التواء الكاحل'
                },
                description: {
                    en: 'During physical education class, a student twisted their ankle while running. The ankle is swollen and painful.',
                    ar: 'أثناء حصة التربية البدنية، التوى كاحل طالب أثناء الجري. الكاحل متورم ومؤلم.'
                },
                options: [
                    {
                        text: {
                            en: 'Apply heat to reduce swelling',
                            ar: 'وضع الحرارة لتقليل التورم'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Heat increases blood flow and can worsen swelling. Cold should be applied first to reduce swelling.',
                            ar: 'غير صحيح. الحرارة تزيد من تدفق الدم ويمكن أن تزيد التورم سوءًا. يجب وضع البرودة أولاً لتقليل التورم.'
                        }
                    },
                    {
                        text: {
                            en: 'Encourage them to walk it off',
                            ar: 'تشجيعهم على المشي للتخلص من الألم'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Walking on a sprained ankle can cause further damage. Rest is essential.',
                            ar: 'غير صحيح. المشي على كاحل ملتوي يمكن أن يسبب المزيد من الضرر. الراحة ضرورية.'
                        }
                    },
                    {
                        text: {
                            en: 'Remember RICE: Rest, Ice, Compression, Elevation',
                            ar: 'تذكر RICE: الراحة، الثلج، الضغط، الرفع'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! RICE (Rest, Ice, Compression, Elevation) is the recommended first aid for sprains. Rest the ankle, apply ice for 20 minutes, use a compression bandage, and elevate the foot above heart level.',
                            ar: 'صحيح! RICE (الراحة، الثلج، الضغط، الرفع) هو الإسعاف الأولي الموصى به للالتواءات. أرح الكاحل، ضع الثلج لمدة 20 دقيقة، استخدم ضمادة ضاغطة، وارفع القدم فوق مستوى القلب.'
                        }
                    }
                ]
            },
            {
                id: 5,
                image: '../assets/images/unconscious.svg',
                title: {
                    en: 'Unconscious Person',
                    ar: 'شخص فاقد الوعي'
                },
                description: {
                    en: 'A student has fainted and is lying unconscious on the floor. They are breathing normally.',
                    ar: 'أغمي على طالب وهو مستلقٍ فاقد الوعي على الأرض. يتنفس بشكل طبيعي.'
                },
                options: [
                    {
                        text: {
                            en: 'Shake them vigorously to wake them up',
                            ar: 'هزهم بقوة لإيقاظهم'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Never shake an unconscious person vigorously, especially if there might be a head or neck injury.',
                            ar: 'غير صحيح. لا تهز أبدًا شخصًا فاقدًا للوعي بقوة، خاصة إذا كان هناك احتمال لإصابة في الرأس أو الرقبة.'
                        }
                    },
                    {
                        text: {
                            en: 'Place them in the recovery position (on their side)',
                            ar: 'وضعهم في وضعية الإفاقة (على جانبهم)'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! The recovery position helps maintain an open airway and prevents choking if the person vomits. Continue to monitor their breathing until help arrives.',
                            ar: 'صحيح! وضعية الإفاقة تساعد على الحفاظ على مجرى الهواء مفتوحًا وتمنع الاختناق إذا تقيأ الشخص. استمر في مراقبة تنفسهم حتى وصول المساعدة.'
                        }
                    },
                    {
                        text: {
                            en: 'Give them water to drink',
                            ar: 'إعطاؤهم ماء للشرب'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Never give food or drink to an unconscious person as they could choke.',
                            ar: 'غير صحيح. لا تعطِ أبدًا الطعام أو الشراب لشخص فاقد للوعي لأنه قد يختنق.'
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
                'Excellent! You are well-prepared for first aid emergencies!' : 
                'ممتاز! أنت مستعد جيدًا لحالات الطوارئ الإسعافية!';
        } else if (percentage >= 80) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Great job! You have good first aid knowledge.' : 
                'عمل رائع! لديك معرفة جيدة بالإسعافات الأولية.';
        } else if (percentage >= 60) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Good effort! Consider reviewing some first aid procedures.' : 
                'مجهود جيد! فكر في مراجعة بعض إجراءات الإسعافات الأولية.';
        } else {
            scoreMessage.textContent = currentLang === 'en' ? 
                'You need more practice with first aid procedures. Try again!' : 
                'تحتاج إلى مزيد من الممارسة مع إجراءات الإسعافات الأولية. حاول مرة أخرى!';
        }
    }
    
    // Event listeners
    startGameBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', nextScenario);
    restartGameBtn.addEventListener('click', startGame);
});