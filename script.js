document.addEventListener('DOMContentLoaded', () => {

    // --- 3D Голографический эффект баннера (мышь + тач на телефоне) ---
    const holoBanner = document.getElementById('holo-banner');
    if (holoBanner) {
        let resetTimer = null;

        const updateBannerTilt = (clientX, clientY) => {
            const rect = holoBanner.getBoundingClientRect();
            const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
            const rx = ((0.5 - y) * 7).toFixed(2);
            const ry = ((x - 0.5) * 9).toFixed(2);
            const bgX = (20 + x * 60).toFixed(1);
            const bgY = (20 + y * 60).toFixed(1);
            const bx = ((x - 0.5) * 14).toFixed(1);
            const by = ((y - 0.5) * 9).toFixed(1);
            const px = ((x - 0.5) * -4).toFixed(1);
            const py = ((y - 0.5) * -3).toFixed(1);
            const fx = ((x - 0.5) * -28).toFixed(1);
            const fy = ((y - 0.5) * -14).toFixed(1);

            holoBanner.classList.add('is-tilting');
            holoBanner.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
            holoBanner.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
            holoBanner.style.setProperty('--bg-x', `${bgX}%`);
            holoBanner.style.setProperty('--bg-y', `${bgY}%`);
            holoBanner.style.setProperty('--bx', `${bx}px`);
            holoBanner.style.setProperty('--by', `${by}px`);
            holoBanner.style.setProperty('--px', `${px}px`);
            holoBanner.style.setProperty('--py', `${py}px`);
            holoBanner.style.setProperty('--fx', `${fx}px`);
            holoBanner.style.setProperty('--fy', `${fy}px`);
            holoBanner.style.setProperty('--rx', `${rx}deg`);
            holoBanner.style.setProperty('--ry', `${ry}deg`);
            holoBanner.style.setProperty('--holo-opacity', '1');
        };

        const resetBannerTilt = () => {
            holoBanner.classList.remove('is-tilting');
            holoBanner.style.setProperty('--rx', '0deg');
            holoBanner.style.setProperty('--ry', '0deg');
            holoBanner.style.setProperty('--mx', '50%');
            holoBanner.style.setProperty('--my', '50%');
            holoBanner.style.setProperty('--bg-x', '50%');
            holoBanner.style.setProperty('--bg-y', '50%');
            holoBanner.style.setProperty('--bx', '0px');
            holoBanner.style.setProperty('--by', '0px');
            holoBanner.style.setProperty('--px', '0px');
            holoBanner.style.setProperty('--py', '0px');
            holoBanner.style.setProperty('--fx', '0px');
            holoBanner.style.setProperty('--fy', '0px');
            holoBanner.style.setProperty('--holo-opacity', '0');
        };

        holoBanner.addEventListener('pointerdown', (e) => {
            if (resetTimer) clearTimeout(resetTimer);
            updateBannerTilt(e.clientX, e.clientY);
        });

        holoBanner.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch' && e.buttons === 0) return;
            if (resetTimer) clearTimeout(resetTimer);
            updateBannerTilt(e.clientX, e.clientY);
        });

        holoBanner.addEventListener('pointerup', (e) => {
            if (e.pointerType === 'touch') {
                resetTimer = setTimeout(resetBannerTilt, 550);
            }
        });

        holoBanner.addEventListener('pointercancel', resetBannerTilt);
        holoBanner.addEventListener('pointerleave', (e) => {
            if (e.pointerType !== 'touch') resetBannerTilt();
        });
    }

    // --- Магическая пыльца (Particles) ---
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        const particleCount = 45; // Количество частичек
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 4 + 2; // размер 2-6 px
            const posX = Math.random() * 100; // по X
            const delay = Math.random() * 10; // задержка
            const duration = Math.random() * 15 + 10; // длительность 10-25 сек
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            
            // Чередуем розовый и холодный синеватый цвет как на озере
            if (Math.random() > 0.6) {
                particle.style.backgroundColor = '#93c5fd'; 
                particle.style.boxShadow = '0 0 12px 3px rgba(147, 197, 253, 0.8)';
            }
            
            particlesContainer.appendChild(particle);
        }
    }

    // --- Функция копирования текста (Промпты) ---
    const copyButtons = document.querySelectorAll('.cadis-copy-btn');
    const toast = document.getElementById('toast');

    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const directText = button.getAttribute('data-clipboard-text');
            
            let textToCopy = "";
            if (directText) {
                textToCopy = directText;
            } else if (targetId) {
                textToCopy = document.getElementById(targetId).innerText.trim();
            }

            if (!textToCopy) return;

            // Используем Clipboard API для копирования
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast();
                
                // Визуальная обратная связь: на 2 секунды меняем подпись кнопки
                const originalText = button.textContent;
                button.textContent = 'Скопировано ✓';
                setTimeout(() => {
                    button.textContent = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Ошибка копирования: ', err);
                alert('Не удалось скопировать текст. Попробуйте выделить его вручную.');
            });
        });
    });

    // Функция показа уведомления
    function showToast() {
        toast.classList.add('show');
        
        // Скрываем уведомление через 3 секунды
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // --- Сворачивание фильтров на мобильной версии (Промпты) ---
    const filterToggleBtn = document.getElementById('filter-toggle-btn');
    const promptsFilterContainer = document.getElementById('prompts-filter-container');
    if (filterToggleBtn && promptsFilterContainer) {
        filterToggleBtn.addEventListener('click', () => {
            const isOpen = promptsFilterContainer.classList.toggle('open');
            filterToggleBtn.setAttribute('aria-expanded', String(isOpen));
            filterToggleBtn.textContent = isOpen ? 'Скрыть фильтры ▴' : 'Фильтры ▾';
        });
    }

    // --- Мобильное меню разделов в шапке ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const siteNav = document.querySelector('.site-nav');
    if (mobileMenuBtn && siteNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = siteNav.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
            mobileMenuBtn.textContent = isOpen ? 'Menu ▴' : 'Menu ▾';
        });
    }

    // --- Предупреждение о переходе по внешней ссылке ---
    const extWarnOverlay = document.getElementById('external-warn-overlay');
    const extWarnClose = document.getElementById('external-warn-close');
    const extWarnCancel = document.getElementById('external-warn-cancel');
    const extWarnTitle = document.getElementById('external-warn-title');
    const extWarnUrl = document.getElementById('external-warn-url');
    const extWarnProceed = document.getElementById('external-warn-proceed');

    if (extWarnOverlay) {
        const closeExtWarn = () => {
            extWarnOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('.external-warn-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const url = link.getAttribute('href');
                const title = link.getAttribute('data-external-title') || 'Внешний сайт';

                if (!url || url === '#') {
                    const toastEl = document.getElementById('toast');
                    if (toastEl) {
                        toastEl.textContent = 'Ссылка на Outfit Lab скоро появится ✨';
                        toastEl.classList.add('show');
                        setTimeout(() => {
                            toastEl.classList.remove('show');
                            toastEl.textContent = 'Скопировано в буфер обмена!';
                        }, 2800);
                    }
                    return;
                }

                extWarnTitle.textContent = `Переход: ${title}`;
                extWarnUrl.textContent = url;
                extWarnProceed.setAttribute('href', url);
                extWarnOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        extWarnClose.addEventListener('click', closeExtWarn);
        extWarnCancel.addEventListener('click', closeExtWarn);
        extWarnProceed.addEventListener('click', () => {
            setTimeout(closeExtWarn, 150);
        });
        extWarnOverlay.addEventListener('click', (e) => {
            if (e.target === extWarnOverlay) closeExtWarn();
        });
    }

    // --- Переключение вкладок на карточках расширений (без модалок) ---
    document.querySelectorAll('.ext-showcase-card').forEach(card => {
        const tabBtns = card.querySelectorAll('.ext-tab-btn');
        const tabPanels = card.querySelectorAll('.ext-tab-panel');
        tabBtns.forEach(tabBtn => {
            tabBtn.addEventListener('click', () => {
                const targetTab = tabBtn.getAttribute('data-ext-tab');
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanels.forEach(p => p.classList.remove('active'));
                tabBtn.classList.add('active');
                const panel = card.querySelector(`#${targetTab}`);
                if (panel) panel.classList.add('active');
            });
        });

        const mobileToggle = card.querySelector('.ext-mobile-toggle');
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                const isOpen = card.classList.toggle('is-open');
                mobileToggle.setAttribute('aria-expanded', String(isOpen));
                mobileToggle.textContent = isOpen ? 'Свернуть ▴' : 'Подробнее ▾';
            });
        }
    });

    // --- Раскрытие карточек расширений (Модальное окно) ---
    const toggleBtns = document.querySelectorAll('.toggle-details-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    if (modalOverlay) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = btn.getAttribute('data-target');
                const detailsDiv = document.getElementById(targetId);
                
                if (detailsDiv) {
                    modalBody.innerHTML = detailsDiv.innerHTML;
                    
                    // Переподключаем слушатель для кнопки внутри модалки
                    const modalCopyBtn = modalBody.querySelector('.cadis-copy-btn');
                    if (modalCopyBtn) {
                        modalCopyBtn.addEventListener('click', () => {
                            const directText = modalCopyBtn.getAttribute('data-clipboard-text');
                            if (directText) {
                                navigator.clipboard.writeText(directText).then(() => {
                                    showToast();
                                    const originalText = modalCopyBtn.textContent;
                                    modalCopyBtn.textContent = 'Скопировано ✓';
                                    setTimeout(() => { modalCopyBtn.textContent = originalText; }, 2000);
                                });
                            }
                        });
                    }

                    // Переключение вкладок внутри сплит-модалки расширений
                    const extTabBtns = modalBody.querySelectorAll('.ext-tab-btn');
                    const extTabPanels = modalBody.querySelectorAll('.ext-tab-panel');
                    extTabBtns.forEach(tabBtn => {
                        tabBtn.addEventListener('click', () => {
                            const targetTab = tabBtn.getAttribute('data-ext-tab');
                            extTabBtns.forEach(b => b.classList.remove('active'));
                            extTabPanels.forEach(p => p.classList.remove('active'));
                            tabBtn.classList.add('active');
                            const panel = modalBody.querySelector(`#${targetTab}`);
                            if (panel) panel.classList.add('active');
                        });
                    });

                    modalOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden'; // блокируем скролл страницы
                }
            });
        });

        const closeModal = () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => { modalBody.innerHTML = ''; }, 300);
        };

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // --- Галерея промптов (Фильтрация и Модальное окно) ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const promptModalOverlay = document.getElementById('prompt-modal-overlay');
    const promptModalClose = document.getElementById('prompt-modal-close');
    const promptModalImg = document.getElementById('prompt-modal-img');
    const promptModalText = document.getElementById('prompt-modal-text');
    const promptModalCopyBtn = document.getElementById('prompt-modal-copy-btn');

    // Кнопка быстрого копирования прямо на карточке промпта
    galleryItems.forEach(item => {
        const text = item.getAttribute('data-prompt');
        if (!text || item.hasAttribute('data-link')) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card-copy-btn';
        btn.textContent = 'Скопировать';
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigator.clipboard.writeText(text).then(() => {
                showToast();
                btn.textContent = 'Скопировано ✓';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = 'Скопировать';
                    btn.classList.remove('copied');
                }, 2000);
            }).catch(err => console.error('Ошибка копирования: ', err));
        });
        item.appendChild(btn);
    });

    // Автоматическое присвоение data-id на основе имени файла картинки
    galleryItems.forEach(item => {
        if (!item.hasAttribute('data-id')) {
            const img = item.querySelector('img');
            if (img) {
                const src = img.getAttribute('src') || '';
                const filenameMatch = src.match(/([^\/]+)\.(jpg|png|webp|jpeg)$/i);
                if (filenameMatch) {
                    item.setAttribute('data-id', filenameMatch[1]);
                }
            }
        }
    });

    // Фильтрация
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                btn.blur();
                const isAllBtn = btn.getAttribute('data-filter') === 'all';
                const isActive = btn.classList.contains('active');
                
                if (isAllBtn) {
                    if (!isActive) {
                        filterBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                    }
                } else {
                    if (isActive) {
                        btn.classList.remove('active');
                    } else {
                        btn.classList.add('active');
                        // Remove active from 'all' button
                        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
                        if (allBtn) allBtn.classList.remove('active');
                    }
                    
                    // If no buttons are active now, make 'all' active
                    const activeBtns = Array.from(filterBtns).filter(b => b.classList.contains('active') && b.getAttribute('data-filter') !== 'all');
                    if (activeBtns.length === 0) {
                        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
                        if (allBtn) allBtn.classList.add('active');
                    }
                }

                // Get all active filters
                const activeFilters = Array.from(filterBtns)
                    .filter(b => b.classList.contains('active') && b.getAttribute('data-filter') !== 'all')
                    .map(b => b.getAttribute('data-filter'));

                galleryItems.forEach(item => {
                    if (activeFilters.length === 0) {
                        item.classList.remove('hidden');
                    } else {
                        const tags = item.getAttribute('data-tags');
                        const itemTags = tags ? tags.split(' ') : [];
                        // Check if item contains ALL active filters
                        const hasAllTags = activeFilters.every(filter => itemTags.includes(filter));
                        
                        if (hasAllTags) {
                            item.classList.remove('hidden');
                        } else {
                            item.classList.add('hidden');
                        }
                    }
                });

                updateResetBtn();
            });
        });

        // Кнопка сброса выбранных тегов (видна, только пока выбран хотя бы один тег)
        const resetFiltersBtn = document.getElementById('filters-reset-btn');
        function updateResetBtn() {
            if (!resetFiltersBtn) return;
            const count = Array.from(filterBtns).filter(b => b.classList.contains('active') && b.getAttribute('data-filter') !== 'all').length;
            resetFiltersBtn.hidden = count === 0;
            resetFiltersBtn.textContent = count > 1 ? `✕ Reset filters (${count})` : '✕ Reset filters';
        }
        if (resetFiltersBtn) {
            resetFiltersBtn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === 'all'));
                galleryItems.forEach(item => item.classList.remove('hidden'));
                const bar = document.getElementById('prompts-filter-container');
                if (bar) bar.scrollTo({ left: 0, behavior: 'smooth' });
                updateResetBtn();
            });
        }
    }

    // Открытие модалки промпта
    if (galleryItems.length > 0 && promptModalOverlay) {
        let currentModalImages = [];
        let currentModalImgIndex = 0;
        const modalPrevBtn = document.getElementById('modal-prev-btn');
        const modalNextBtn = document.getElementById('modal-next-btn');

        const updateModalImage = () => {
            if (currentModalImages.length > 0) {
                promptModalImg.src = currentModalImages[currentModalImgIndex];
                promptModalImg.style.display = 'block';
                const canNavigate = currentModalImages.length > 1 || (activePromptItem && getVisiblePromptItems().length > 1);
                if (canNavigate) {
                    if (modalPrevBtn) modalPrevBtn.style.display = 'flex';
                    if (modalNextBtn) modalNextBtn.style.display = 'flex';
                } else {
                    if (modalPrevBtn) modalPrevBtn.style.display = 'none';
                    if (modalNextBtn) modalNextBtn.style.display = 'none';
                }
            } else {
                promptModalImg.style.display = 'none';
                if (modalPrevBtn) modalPrevBtn.style.display = 'none';
                if (modalNextBtn) modalNextBtn.style.display = 'none';
            }
        };

        const getVisiblePromptItems = () => Array.from(galleryItems).filter(el => !el.classList.contains('hidden') && !el.hasAttribute('data-link'));
        let activePromptItem = null;

        const showSiblingPrompt = (direction) => {
            const visible = getVisiblePromptItems();
            if (visible.length <= 1 || !activePromptItem) return;
            const idx = visible.indexOf(activePromptItem);
            if (idx === -1) return;
            const nextIdx = (idx + direction + visible.length) % visible.length;
            visible[nextIdx].click();
        };

        const showPrevModalImg = () => {
            if (currentModalImages.length > 1 && currentModalImgIndex > 0) {
                currentModalImgIndex--;
                updateModalImage();
            } else {
                showSiblingPrompt(-1);
            }
        };

        const showNextModalImg = () => {
            if (currentModalImages.length > 1 && currentModalImgIndex < currentModalImages.length - 1) {
                currentModalImgIndex++;
                updateModalImage();
            } else {
                showSiblingPrompt(1);
            }
        };

        if (modalPrevBtn) modalPrevBtn.addEventListener('click', showPrevModalImg);
        if (modalNextBtn) modalNextBtn.addEventListener('click', showNextModalImg);

        // Клавиатурные стрелки при открытой модалке
        document.addEventListener('keydown', (e) => {
            if (promptModalOverlay.classList.contains('active')) {
                if (e.key === 'ArrowLeft') showPrevModalImg();
                if (e.key === 'ArrowRight') showNextModalImg();
            }
        });

        // Свайпы на мобильных в модалке
        let modalTouchStartX = 0;
        let modalTouchEndX = 0;
        const modalImgContainer = document.querySelector('.prompt-modal-image-container');
        if (modalImgContainer) {
            modalImgContainer.addEventListener('touchstart', e => {
                modalTouchStartX = e.changedTouches[0].screenX;
            }, {passive: true});
            modalImgContainer.addEventListener('touchend', e => {
                modalTouchEndX = e.changedTouches[0].screenX;
                if (modalTouchStartX - modalTouchEndX > 50) showNextModalImg();
                if (modalTouchEndX - modalTouchStartX > 50) showPrevModalImg();
            }, {passive: true});
        }

        galleryItems.forEach(item => {
            const openModal = () => {
                activePromptItem = item;
                const img = item.querySelector('img');
                const imagesAttr = item.getAttribute('data-images');
                if (imagesAttr) {
                    currentModalImages = imagesAttr.split(',').map(s => s.trim()).filter(Boolean);
                    currentModalImgIndex = 0;
                } else if (img) {
                    currentModalImages = [img.getAttribute('data-full') || img.src]; // в сетке лёгкое превью, в окне — оригинал
                    currentModalImgIndex = 0;
                } else {
                    currentModalImages = [];
                    currentModalImgIndex = 0;
                }

                const promptText = item.getAttribute('data-prompt') || '';
                const tags = item.getAttribute('data-tags') ? item.getAttribute('data-tags').split(' ') : [];
                const note = item.getAttribute('data-note') || '';
                const externalLink = item.getAttribute('data-link');

                const updateContent = () => {
                    // Заголовок в шапке сторис-просмотра
                    const storyTitleEl = document.getElementById('story-viewer-title');
                    if (storyTitleEl) {
                        const promptId = item.getAttribute('data-id');
                        const modelTag = tags.includes('nano-lite') ? 'Nano Banana 2 Lite' : (tags.includes('nano-pro') ? 'Nano Banana Pro' : '');
                        const prefix = promptId && /^\d+$/.test(promptId) ? `Prompt #${promptId}` : 'Prompt';
                        storyTitleEl.textContent = modelTag ? `${prefix} • ${modelTag}` : prefix;
                    }

                    const storySegs = document.querySelectorAll('#story-progress-track .story-seg');
                    if (storySegs.length > 0) {
                        const visible = getVisiblePromptItems();
                        const pos = Math.max(0, visible.indexOf(item));
                        const activeSegIdx = pos % storySegs.length;
                        storySegs.forEach((seg, idx) => seg.classList.toggle('active', idx === activeSegIdx));
                    }

                    // Заполняем мета-информацию
                    const metaContainer = document.getElementById('prompt-modal-meta');
                    if (metaContainer) {
                        let metaHTML = '';
                        
                        const tagDisplayNames = {
                            'nano-pro': 'Nano Banana Pro',
                            'nano-lite': 'Nano Banana 2 Lite',
                            'meme': 'Meme',
                            'gacha': 'Gacha',
                            'solo': 'Solo',
                            'duo': 'Duo',
                            'female': 'Female',
                            'male': 'Male',
                            'fantasy': 'Fantasy',
                            'modern': 'Modern',
                            'costume': 'Costume',
                            'wedding': 'Wedding',
                            'collection': 'Collection'
                        };
                        
                        // Сначала выводим модель
                        tags.forEach(t => {
                            if (t === 'nano-pro' || t === 'nano-lite') {
                                metaHTML += `<span class="tag">${tagDisplayNames[t]}</span>`;
                            }
                        });
                        
                        // Затем остальные теги
                        tags.forEach(t => {
                            if (t && t !== 'nano-pro' && t !== 'nano-lite') {
                                const displayName = tagDisplayNames[t] || (t.charAt(0).toUpperCase() + t.slice(1));
                                metaHTML += `<span class="tag">${displayName}</span>`;
                            }
                        });
                        
                        // Выводим примечание, если оно есть
                        if (note) {
                            metaHTML += `<div class="prompt-note" style="width: 100%; color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem; padding: 0.6rem; background: rgba(217, 123, 181, 0.05); border-left: 3px solid var(--accent-pink); border-radius: 4px;">⚠️ ${note}</div>`;
                        }
                        
                        metaContainer.innerHTML = metaHTML;
                    }

                    updateModalImage();

                    promptModalText.textContent = promptText;
                    
                    // Скрываем длинный текст промпта по умолчанию (и на ПК, и на телефоне)
                    const textWrapper = document.getElementById('prompt-modal-text-wrapper');
                    const toggleBtn = document.getElementById('prompt-modal-toggle-btn');
                    const fadeEl = document.getElementById('prompt-modal-fade');
                    
                    if (textWrapper && toggleBtn) {
                        promptModalText.classList.remove('collapsed', 'expanded');
                        textWrapper.classList.remove('expanded');
                        if (fadeEl) fadeEl.classList.remove('active');

                        if (promptText && !externalLink) {
                            toggleBtn.classList.add('active');
                            toggleBtn.textContent = 'Открыть промпт';
                            toggleBtn.style.display = 'block';
                        } else {
                            toggleBtn.classList.remove('active');
                            toggleBtn.style.display = 'none';
                        }
                    }
                    
                    if (externalLink) {
                        promptModalCopyBtn.textContent = 'Перейти к коллекции';
                        promptModalCopyBtn.onclick = () => {
                            window.open(externalLink, '_blank');
                        };
                    } else {
                        promptModalCopyBtn.textContent = 'Скопировать промпт';
                        promptModalCopyBtn.onclick = () => {
                            if (promptText) {
                                navigator.clipboard.writeText(promptText).then(() => {
                                    showToast();
                                    const originalText = promptModalCopyBtn.textContent;
                                    promptModalCopyBtn.textContent = 'Скопировано!';
                                    promptModalCopyBtn.style.backgroundColor = '#4CAF50';
                                    promptModalCopyBtn.style.borderColor = '#4CAF50';
                                    setTimeout(() => { 
                                        promptModalCopyBtn.textContent = originalText; 
                                        promptModalCopyBtn.style.backgroundColor = '';
                                        promptModalCopyBtn.style.borderColor = '';
                                    }, 2000);
                                });
                            }
                        };
                    }

                    // Логика связанных промптов
                    const relatedContainer = document.getElementById('prompt-modal-related-container');
                    const relatedList = document.getElementById('prompt-modal-related-list');
                    const relatedBtn = document.getElementById('prompt-modal-related-btn');
                    const modalContentEl = document.querySelector('.prompt-modal-content');
                    if (modalContentEl) modalContentEl.classList.remove('related-open');
                    if (relatedBtn) relatedBtn.hidden = true;
                    if (relatedContainer && relatedList) {
                        relatedList.innerHTML = '';
                        const relatedIdsStr = item.getAttribute('data-related');
                        if (relatedIdsStr) {
                            const relatedIds = relatedIdsStr.split(',').map(id => id.trim());
                            let foundAny = false;
                            
                            galleryItems.forEach(gItem => {
                                const gId = gItem.getAttribute('data-id');
                                if (gId && relatedIds.includes(gId)) {
                                    foundAny = true;
                                    const relatedImg = gItem.querySelector('img');
                                    if (relatedImg) {
                                        const thumb = document.createElement('div');
                                        thumb.className = 'related-item';
                                        thumb.innerHTML = `<img src="${relatedImg.src}" alt="Prompt ${gId}">`;
                                        thumb.title = `Открыть связанный промпт ${gId}`;
                                        thumb.addEventListener('click', () => {
                                            if (gItem.openModal) gItem.openModal();
                                        });
                                        relatedList.appendChild(thumb);
                                    }
                                }
                            });
                            
                            if (foundAny) {
                                relatedContainer.style.display = 'block';
                                if (relatedBtn) relatedBtn.hidden = false;
                            } else {
                                relatedContainer.style.display = 'none';
                            }
                        } else {
                            relatedContainer.style.display = 'none';
                        }
                    }
                };

                // Сброс скролла и мгновенное переключение без моргания, если модалка уже открыта
                if (promptModalOverlay.classList.contains('active')) {
                    const modalBody = document.querySelector('.prompt-modal-body');
                    const textContainer = document.querySelector('.prompt-modal-text-container');
                    updateContent();
                    if (modalBody) modalBody.scrollTop = 0;
                    if (textContainer) textContainer.scrollTop = 0;
                } else {
                    updateContent();
                    // Сброс скролла при первом открытии
                    const modalBody = document.querySelector('.prompt-modal-body');
                    const textContainer = document.querySelector('.prompt-modal-text-container');
                    if (modalBody) modalBody.scrollTop = 0;
                    if (textContainer) textContainer.scrollTop = 0;
                    
                    promptModalOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            };

            item.openModal = openModal;
            item.addEventListener('click', openModal);
        });

        const closePromptModal = () => {
            promptModalOverlay.classList.remove('active');
            const mc = document.querySelector('.prompt-modal-content');
            if (mc) mc.classList.remove('related-open');
            document.body.style.overflow = '';
        };

        // Кнопка-иконка «Связанные промпты» (на телефоне): открывает и закрывает список
        const relatedToggleBtn = document.getElementById('prompt-modal-related-btn');
        const relatedModalContent = document.querySelector('.prompt-modal-content');
        if (relatedToggleBtn && relatedModalContent) {
            relatedToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                relatedModalContent.classList.toggle('related-open');
            });
            relatedModalContent.addEventListener('click', (e) => {
                if (!relatedModalContent.classList.contains('related-open')) return;
                if (e.target.closest('#prompt-modal-related-container') || e.target.closest('#prompt-modal-related-btn')) return;
                relatedModalContent.classList.remove('related-open');
            });
        }

        promptModalClose.addEventListener('click', closePromptModal);
        promptModalOverlay.addEventListener('click', (e) => {
            if (e.target === promptModalOverlay) closePromptModal();
        });
        
        // Подсчет общего количества промптов
        const calculateTotalPrompts = () => {
            let total = 0;
            galleryItems.forEach(item => {
                if (item.classList.contains('collection-item') || item.hasAttribute('data-count')) {
                    const count = parseInt(item.getAttribute('data-count') || '0');
                    total += count;
                } else {
                    total += 1;
                }
            });
            
            const counterEl = document.getElementById('total-prompts-counter');
            if (counterEl) {
                counterEl.textContent = `${total} шт.`;
            }
        };

        // Запускаем подсчет при инициализации
        calculateTotalPrompts();
        
        // Открытие промпта по хешу из URL
        if (window.location.hash) {
            const hashId = window.location.hash.substring(1);
            const targetItem = document.getElementById(hashId);
            if (targetItem && targetItem.classList.contains('gallery-item')) {
                setTimeout(() => {
                    targetItem.click();
                    // Скроллим к элементу для удобства
                    targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 150);
            }
        }
    }

    // Обработчик кнопки открытия поверхностного окна с текстом промпта
    const togglePromptBtn = document.getElementById('prompt-modal-toggle-btn');
    const promptTextOverlay = document.getElementById('prompt-text-overlay');
    const promptTextClose = document.getElementById('prompt-text-close');
    const promptTextModalContent = document.getElementById('prompt-text-modal-content');
    const promptTextModalMeta = document.getElementById('prompt-text-modal-meta');
    const promptTextModalCopy = document.getElementById('prompt-text-modal-copy');

    if (togglePromptBtn && promptTextOverlay) {
        const closeTextOverlay = () => {
            promptTextOverlay.classList.remove('active');
        };

        togglePromptBtn.addEventListener('click', () => {
            const textEl = document.getElementById('prompt-modal-text');
            const metaEl = document.getElementById('prompt-modal-meta');
            if (promptTextModalContent && textEl) {
                promptTextModalContent.textContent = textEl.textContent;
            }
            if (promptTextModalMeta && metaEl) {
                promptTextModalMeta.innerHTML = metaEl.innerHTML;
            }
            promptTextOverlay.classList.add('active');
        });

        if (promptTextClose) promptTextClose.addEventListener('click', closeTextOverlay);
        promptTextOverlay.addEventListener('click', (e) => {
            if (e.target === promptTextOverlay) closeTextOverlay();
        });
        if (promptTextModalCopy) {
            promptTextModalCopy.addEventListener('click', () => {
                const txt = promptTextModalContent ? promptTextModalContent.textContent : '';
                if (!txt) return;
                navigator.clipboard.writeText(txt).then(() => {
                    showToast();
                    const orig = promptTextModalCopy.textContent;
                    promptTextModalCopy.textContent = 'Скопировано!';
                    promptTextModalCopy.style.backgroundColor = '#4CAF50';
                    promptTextModalCopy.style.borderColor = '#4CAF50';
                    setTimeout(() => {
                        promptTextModalCopy.textContent = orig;
                        promptTextModalCopy.style.backgroundColor = '';
                        promptTextModalCopy.style.borderColor = '';
                    }, 2000);
                });
            });
        }
    }

    // Инициализация каруселей прокрутки картинок в карточках (на странице промптов и других)
    const promptCarousels = document.querySelectorAll('.gallery-item .style-carousel');
    promptCarousels.forEach(carousel => {
        const dotsContainer = carousel.nextElementSibling;
        const dots = dotsContainer && dotsContainer.classList.contains('carousel-pagination') ? 
                     dotsContainer.querySelectorAll('.carousel-dot') : [];
        
        carousel.addEventListener('scroll', () => {
            if (dots.length > 0) {
                const scrollPosition = carousel.scrollLeft;
                const itemWidth = carousel.clientWidth;
                const activeIndex = Math.round(scrollPosition / itemWidth);
                dots.forEach(d => d.classList.remove('active'));
                if (dots[activeIndex]) {
                    dots[activeIndex].classList.add('active');
                }
            }
        }, { passive: true });
        
        // Drag-to-scroll для мыши
        let isDown = false;
        let startX;
        let scrollLeft;
        let hasDragged = false;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            hasDragged = false;
            carousel.style.cursor = 'grabbing';
            carousel.style.scrollSnapType = 'none';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = '';
            carousel.style.scrollSnapType = '';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = '';
            carousel.style.scrollSnapType = '';
            requestAnimationFrame(() => {
                if (carousel.scrollLeft !== scrollLeft) {
                    carousel.scrollLeft += (carousel.scrollLeft > scrollLeft ? 1 : -1);
                }
            });
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            hasDragged = true;
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });

        // Предотвращаем клик открытия модалки, если пользователь перетаскивал картинки мышью
        carousel.addEventListener('click', (e) => {
            if (hasDragged) {
                e.stopPropagation();
            }
        }, true);
    });
    // Логика копирования оверлеев с карточки
    const copyOverlayBtns = document.querySelectorAll('.copy-overlay-btn');
    copyOverlayBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Чтобы не кликнулось на карточку, если кнопка вдруг перекрывает
            const promptText = btn.getAttribute('data-prompt');
            if (promptText) {
                navigator.clipboard.writeText(promptText).then(() => {
                    if (window.showToast) window.showToast();
                    const originalText = btn.textContent;
                    btn.textContent = 'Скопировано! ✓';
                    btn.style.backgroundColor = '#4CAF50';
                    btn.style.borderColor = '#4CAF50';
                    btn.style.color = 'white';
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.backgroundColor = '';
                        btn.style.borderColor = '';
                        btn.style.color = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Ошибка копирования: ', err);
                });
            }
        });
    });

});

// ===== Приближение картинки в окне =====
// Компьютер: колесо мыши, двойной клик, перетаскивание.
// Телефон: щипок двумя пальцами, двойной тап, перетаскивание одним пальцем.
(function () {
    const img = document.getElementById('prompt-modal-img');
    if (!img) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const MAX = 5;
    let s = 1, tx = 0, ty = 0;

    function radius() { return parseFloat(getComputedStyle(img).borderTopLeftRadius) || 0; }
    function clamp() {
        const w = img.offsetWidth, h = img.offsetHeight;
        tx = Math.min(0, Math.max(w * (1 - s), tx));
        ty = Math.min(0, Math.max(h * (1 - s), ty));
    }
    function apply() {
        const w = img.offsetWidth, h = img.offsetHeight;
        if (s <= 1.001) {
            s = 1; tx = 0; ty = 0;
            img.style.transform = '';
            img.style.clipPath = '';
            img.style.touchAction = 'pan-y';
            if (finePointer) img.style.cursor = 'zoom-in';
            img.classList.remove('is-zoomed');
            return;
        }
        clamp();
        img.style.transformOrigin = '0 0';
        img.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
        // Обрезаем увеличенную картинку по её исходной рамке (со скруглением)
        const l = -tx / s, t = -ty / s, r = w - (w - tx) / s, b = h - (h - ty) / s;
        img.style.clipPath = `inset(${t}px ${r}px ${b}px ${l}px round ${radius() / s}px)`;
        img.style.touchAction = 'none';
        if (finePointer) img.style.cursor = mouseDrag ? 'grabbing' : 'grab';
        img.classList.add('is-zoomed');
    }
    // Точка на экране -> координаты внутри исходной рамки картинки
    function boxPoint(clientX, clientY) {
        const rect = img.getBoundingClientRect();
        return { x: clientX - (rect.left - tx), y: clientY - (rect.top - ty) };
    }
    function zoomAt(clientX, clientY, next) {
        const m = boxPoint(clientX, clientY);
        next = Math.min(MAX, Math.max(1, next));
        const lx = (m.x - tx) / s, ly = (m.y - ty) / s;
        s = next;
        tx = m.x - s * lx;
        ty = m.y - s * ly;
        apply();
    }
    function reset() { s = 1; apply(); }

    img.style.touchAction = 'pan-y';
    img.addEventListener('dragstart', e => e.preventDefault());

    // ---------- Мышь ----------
    let mouseDrag = false, moved = false, lastX = 0, lastY = 0;
    if (finePointer) {
        img.style.cursor = 'zoom-in';
        img.addEventListener('wheel', e => {
            e.preventDefault();
            // плавно и для мыши, и для тачпада: сила зависит от прокрутки
            const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
            zoomAt(e.clientX, e.clientY, s * Math.exp(-Math.max(-150, Math.min(150, dy)) * 0.0018));
        }, { passive: false });
        img.addEventListener('dblclick', e => {
            e.preventDefault();
            zoomAt(e.clientX, e.clientY, s > 1 ? 1 : 2.5);
        });
        img.addEventListener('mousedown', e => {
            if (s <= 1 || e.button !== 0) return;
            e.preventDefault();
            mouseDrag = true; moved = false; lastX = e.clientX; lastY = e.clientY;
            apply();
        });
        window.addEventListener('mousemove', e => {
            if (!mouseDrag) return;
            tx += e.clientX - lastX; ty += e.clientY - lastY;
            lastX = e.clientX; lastY = e.clientY; moved = true;
            apply();
        });
        window.addEventListener('mouseup', () => { if (mouseDrag) { mouseDrag = false; apply(); } });
    }

    // ---------- Пальцы ----------
    let gesture = false;          // идёт щипок/перетаскивание — свайпы листания не срабатывают
    let pinchDist = 0, pinchScale = 1, pinchMid = null;
    let panX = 0, panY = 0, touchMoved = false;
    let lastTap = 0, lastTapX = 0, lastTapY = 0;

    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const mid = (a, b) => ({ x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });

    img.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
            gesture = true;
            pinchDist = dist(e.touches[0], e.touches[1]);
            pinchScale = s;
            pinchMid = mid(e.touches[0], e.touches[1]);
        } else if (e.touches.length === 1) {
            panX = e.touches[0].clientX; panY = e.touches[0].clientY;
            touchMoved = false;
            if (s > 1) gesture = true;
        }
        if (gesture) e.stopPropagation();
    }, { passive: true });

    img.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && pinchDist) {
            if (e.cancelable) e.preventDefault();
            const m = mid(e.touches[0], e.touches[1]);
            // сдвиг двумя пальцами + масштаб вокруг центра щипка
            tx += m.x - pinchMid.x; ty += m.y - pinchMid.y;
            pinchMid = m;
            zoomAt(m.x, m.y, pinchScale * dist(e.touches[0], e.touches[1]) / pinchDist);
            touchMoved = true;
        } else if (e.touches.length === 1 && s > 1) {
            if (e.cancelable) e.preventDefault();
            const t = e.touches[0];
            tx += t.clientX - panX; ty += t.clientY - panY;
            panX = t.clientX; panY = t.clientY;
            touchMoved = true;
            apply();
        } else if (e.touches.length === 1) {
            if (Math.hypot(e.touches[0].clientX - panX, e.touches[0].clientY - panY) > 10) touchMoved = true;
        }
        if (gesture) e.stopPropagation();
    }, { passive: false });

    img.addEventListener('touchend', e => {
        const wasGesture = gesture;
        if (e.touches.length < 2) pinchDist = 0;
        if (e.touches.length === 1) {
            // один палец остался после щипка — продолжаем перетаскивать от него
            panX = e.touches[0].clientX; panY = e.touches[0].clientY;
        }
        // двойной тап
        if (e.touches.length === 0 && !touchMoved && e.changedTouches.length === 1) {
            const t = e.changedTouches[0];
            const now = Date.now();
            if (now - lastTap < 300 && Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 30) {
                zoomAt(t.clientX, t.clientY, s > 1 ? 1 : 2.5);
                lastTap = 0;
                e.stopPropagation();
                if (e.cancelable) e.preventDefault();
                return;
            }
            lastTap = now; lastTapX = t.clientX; lastTapY = t.clientY;
        }
        if (e.touches.length === 0) gesture = false;
        if (wasGesture || s > 1) e.stopPropagation();
    }, { passive: false });

    // Клик после перетаскивания не должен ничего открывать/закрывать
    img.addEventListener('click', e => {
        if (moved || s > 1) { e.stopPropagation(); moved = false; }
    }, true);

    // Новая картинка или повторное открытие окна — сбрасываем масштаб
    new MutationObserver(reset).observe(img, { attributes: true, attributeFilter: ['src'] });
    window.addEventListener('resize', reset);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') reset(); });
})();
