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
                image: '../assets/images/lab-goggles.svg',
                title: {
                    en: 'Chemical Splash Risk',
                    ar: 'خطر تناثر المواد الكيميائية'
                },
                description: {
                    en: 'You are about to conduct an experiment with chemicals that could splash. What should you wear for eye protection?',
                    ar: 'أنت على وشك إجراء تجربة بمواد كيميائية قد تتناثر. ماذا يجب أن ترتدي لحماية عينيك؟'
                },
                options: [
                    {
                        text: {
                            en: 'Regular eyeglasses',
                            ar: 'نظارات عادية'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Regular eyeglasses do not provide adequate protection against chemical splashes. They do not seal around the eyes and chemicals can still enter from the sides or top.',
                            ar: 'غير صحيح. النظارات العادية لا توفر حماية كافية ضد تناثر المواد الكيميائية. فهي لا تغلق حول العينين ويمكن للمواد الكيميائية أن تدخل من الجوانب أو الأعلى.'
                        }
                    },
                    {
                        text: {
                            en: 'Safety goggles',
                            ar: 'نظارات السلامة'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Safety goggles provide complete protection around your eyes and prevent chemicals from splashing into them from any direction.',
                            ar: 'صحيح! نظارات السلامة توفر حماية كاملة حول عينيك وتمنع المواد الكيميائية من التناثر إليها من أي اتجاه.'
                        }
                    },
                    {
                        text: {
                            en: 'No eye protection is needed',
                            ar: 'لا حاجة لحماية العينين'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Working with chemicals without eye protection is extremely dangerous. Chemical splashes can cause serious eye damage or blindness.',
                            ar: 'غير صحيح. العمل بالمواد الكيميائية بدون حماية للعينين خطير للغاية. يمكن أن يسبب تناثر المواد الكيميائية ضررًا خطيرًا للعين أو العمى.'
                        }
                    }
                ]
            },
            {
                id: 2,
                image: '../assets/images/lab-spill.svg',
                title: {
                    en: 'Chemical Spill',
                    ar: 'انسكاب المواد الكيميائية'
                },
                description: {
                    en: 'You accidentally spill a chemical on the lab bench. What should you do first?',
                    ar: 'لقد سكبت عن طريق الخطأ مادة كيميائية على طاولة المختبر. ماذا يجب أن تفعل أولاً؟'
                },
                options: [
                    {
                        text: {
                            en: 'Clean it up yourself immediately',
                            ar: 'نظفها بنفسك على الفور'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. You should not attempt to clean up a chemical spill without knowing what the chemical is and the proper cleanup procedure. This could be dangerous.',
                            ar: 'غير صحيح. لا يجب أن تحاول تنظيف انسكاب المواد الكيميائية دون معرفة ما هي المادة الكيميائية وإجراء التنظيف المناسب. هذا قد يكون خطيرًا.'
                        }
                    },
                    {
                        text: {
                            en: 'Ignore it and continue with your experiment',
                            ar: 'تجاهلها ومواصلة التجربة'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Ignoring a chemical spill is dangerous. The spilled chemical could react with other substances, release harmful vapors, or cause damage to equipment or injury to people.',
                            ar: 'غير صحيح. تجاهل انسكاب المواد الكيميائية أمر خطير. يمكن أن تتفاعل المادة الكيميائية المنسكبة مع مواد أخرى، أو تطلق أبخرة ضارة، أو تسبب ضررًا للمعدات أو إصابة للأشخاص.'
                        }
                    },
                    {
                        text: {
                            en: 'Alert your teacher immediately',
                            ar: 'تنبيه معلمك على الفور'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! You should always alert your teacher immediately about any chemical spill. They will know the proper procedure for safely cleaning up the specific chemical that was spilled.',
                            ar: 'صحيح! يجب عليك دائمًا تنبيه معلمك على الفور بشأن أي انسكاب للمواد الكيميائية. سيعرفون الإجراء المناسب للتنظيف الآمن للمادة الكيميائية المحددة التي انسكبت.'
                        }
                    }
                ]
            },
            {
                id: 3,
                image: '../assets/images/lab-fire.svg',
                title: {
                    en: 'Laboratory Fire',
                    ar: 'حريق في المختبر'
                },
                description: {
                    en: 'A small fire starts on a lab bench during an experiment. What should you do?',
                    ar: 'بدأ حريق صغير على طاولة المختبر أثناء التجربة. ماذا يجب أن تفعل؟'
                },
                options: [
                    {
                        text: {
                            en: 'Try to extinguish it with water',
                            ar: 'حاول إطفاءه بالماء'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Water should not be used on chemical or electrical fires, which are common in labs. Water can spread some chemical fires or cause electrical shocks.',
                            ar: 'غير صحيح. لا ينبغي استخدام الماء في حرائق المواد الكيميائية أو الكهربائية، وهي شائعة في المختبرات. يمكن للماء أن ينشر بعض حرائق المواد الكيميائية أو يسبب صدمات كهربائية.'
                        }
                    },
                    {
                        text: {
                            en: 'Alert your teacher and evacuate if instructed',
                            ar: 'تنبيه معلمك والإخلاء إذا تم توجيهك'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Alert your teacher immediately. They will assess the situation and may use the appropriate fire extinguisher or evacuate the lab if necessary.',
                            ar: 'صحيح! نبه معلمك على الفور. سيقومون بتقييم الوضع وقد يستخدمون طفاية الحريق المناسبة أو إخلاء المختبر إذا لزم الأمر.'
                        }
                    },
                    {
                        text: {
                            en: 'Cover the fire with a notebook to smother it',
                            ar: 'تغطية الحريق بدفتر ملاحظات لخنقه'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Paper products like notebooks are flammable and will make the fire worse. Never try to smother a lab fire with flammable materials.',
                            ar: 'غير صحيح. المنتجات الورقية مثل دفاتر الملاحظات قابلة للاشتعال وستجعل الحريق أسوأ. لا تحاول أبدًا خنق حريق المختبر بمواد قابلة للاشتعال.'
                        }
                    }
                ]
            },
            {
                id: 4,
                image: '../assets/images/lab-eating.svg',
                title: {
                    en: 'Food in the Lab',
                    ar: 'الطعام في المختبر'
                },
                description: {
                    en: 'Your friend brings a snack to eat during the lab session. What should you do?',
                    ar: 'أحضر صديقك وجبة خفيفة ليأكلها أثناء حصة المختبر. ماذا يجب أن تفعل؟'
                },
                options: [
                    {
                        text: {
                            en: 'Share the snack with them',
                            ar: 'مشاركة الوجبة الخفيفة معهم'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Eating in the lab is strictly prohibited. Lab surfaces and the air may be contaminated with chemicals or biological materials that could make you sick if ingested.',
                            ar: 'غير صحيح. الأكل في المختبر ممنوع منعًا باتًا. قد تكون أسطح المختبر والهواء ملوثة بمواد كيميائية أو بيولوجية يمكن أن تجعلك مريضًا إذا تم ابتلاعها.'
                        }
                    },
                    {
                        text: {
                            en: 'Tell them to eat it quickly before the teacher notices',
                            ar: 'أخبرهم بتناوله بسرعة قبل أن يلاحظ المعلم'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Encouraging someone to break lab safety rules puts them at risk. Food should never be consumed in a laboratory under any circumstances.',
                            ar: 'غير صحيح. تشجيع شخص ما على كسر قواعد سلامة المختبر يعرضهم للخطر. يجب ألا يتم تناول الطعام في المختبر تحت أي ظرف من الظروف.'
                        }
                    },
                    {
                        text: {
                            en: 'Remind them that eating is not allowed in the lab',
                            ar: 'ذكرهم بأن الأكل غير مسموح به في المختبر'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Eating or drinking in the laboratory is strictly prohibited. Food can become contaminated with harmful substances, and eating can transfer chemicals from your hands to your mouth.',
                            ar: 'صحيح! الأكل أو الشرب في المختبر ممنوع منعًا باتًا. يمكن أن يتلوث الطعام بمواد ضارة، ويمكن أن ينقل الأكل المواد الكيميائية من يديك إلى فمك.'
                        }
                    }
                ]
            },
            {
                id: 5,
                image: '../assets/images/lab-labels.svg',
                title: {
                    en: 'Chemical Labels',
                    ar: 'ملصقات المواد الكيميائية'
                },
                description: {
                    en: 'You need to use a chemical for your experiment, but the label is partially worn off. What should you do?',
                    ar: 'تحتاج إلى استخدام مادة كيميائية لتجربتك، ولكن الملصق متآكل جزئيًا. ماذا يجب أن تفعل؟'
                },
                options: [
                    {
                        text: {
                            en: 'Use it anyway since you think you know what it is',
                            ar: 'استخدمها على أي حال لأنك تعتقد أنك تعرف ما هي'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Never use a chemical if you cannot clearly identify it. Using an unknown chemical can lead to unexpected reactions, hazards, or experimental errors.',
                            ar: 'غير صحيح. لا تستخدم أبدًا مادة كيميائية إذا لم تتمكن من تحديدها بوضوح. يمكن أن يؤدي استخدام مادة كيميائية غير معروفة إلى تفاعلات غير متوقعة أو مخاطر أو أخطاء تجريبية.'
                        }
                    },
                    {
                        text: {
                            en: 'Ask your lab partner to guess what it might be',
                            ar: 'اطلب من شريكك في المختبر أن يخمن ما قد تكون'
                        },
                        correct: false,
                        feedback: {
                            en: 'Incorrect. Guessing the identity of chemicals is extremely dangerous. Different chemicals can look identical but have very different properties and hazards.',
                            ar: 'غير صحيح. تخمين هوية المواد الكيميائية أمر خطير للغاية. يمكن أن تبدو المواد الكيميائية المختلفة متطابقة ولكن لها خصائص ومخاطر مختلفة جدًا.'
                        }
                    },
                    {
                        text: {
                            en: 'Inform your teacher and ask for a properly labeled container',
                            ar: 'إبلاغ معلمك وطلب حاوية ذات ملصق صحيح'
                        },
                        correct: true,
                        feedback: {
                            en: 'Correct! Always inform your teacher if a chemical label is missing or unreadable. Never use chemicals from unlabeled or improperly labeled containers.',
                            ar: 'صحيح! أبلغ معلمك دائمًا إذا كان ملصق المادة الكيميائية مفقودًا أو غير مقروء. لا تستخدم أبدًا مواد كيميائية من حاويات غير معنونة أو ذات ملصقات غير صحيحة.'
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
                'Excellent! You are well-prepared for lab safety!' : 
                'ممتاز! أنت مستعد جيدًا لسلامة المختبر!';
        } else if (percentage >= 80) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Great job! You have good knowledge of lab safety.' : 
                'عمل رائع! لديك معرفة جيدة بسلامة المختبر.';
        } else if (percentage >= 60) {
            scoreMessage.textContent = currentLang === 'en' ? 
                'Good effort! Consider reviewing some lab safety procedures.' : 
                'مجهود جيد! فكر في مراجعة بعض إجراءات سلامة المختبر.';
        } else {
            scoreMessage.textContent = currentLang === 'en' ? 
                'You need more practice with lab safety procedures. Try again!' : 
                'تحتاج إلى مزيد من الممارسة مع إجراءات سلامة المختبر. حاول مرة أخرى!';
        }
    }
    
    // Event listeners
    startGameBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', nextScenario);
    restartGameBtn.addEventListener('click', startGame);
});