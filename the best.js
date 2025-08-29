
            const backToPortfolioBtn = document.getElementById('backToPortfolio');
        // Initialize AOS
        AOS.init({
            once: true,
            offset: 100,
            duration: 800,
            easing: 'ease-in-out'
        });

        // Data Management Functions
        function getPortfolioData() {
            const data = localStorage.getItem('portfolioData');
            return data ? JSON.parse(data) : {
                projects: [],
                services: [],
                messages: [],
                profile: {
                    name: "R.SEGO.R",
                    title: "Software Development  &  Designer",
                    bio: "R.SEGO.R is a driven and innovative Frontend Developer currently enhancing his skills as a Software Development Student at APEKI Tumba TSS. With an insatiable curiosity for emerging technologies, SEGO approaches each project with boundless enthusiasm and creative energy that transforms ideas into captivating digital experiences.",
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                },
                settings: {
                    siteTitle: "R.SEGO.R | Frontend Developer",
                    emailNotifications: true
                }
            };
        }

        function savePortfolioData(data) {
            localStorage.setItem('portfolioData', JSON.stringify(data));
        }

        function generateUniqueId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
        }

        // Initialize Data
        function initializeData() {
            const data = getPortfolioData();
            
            // Add initial data if empty
            if (data.projects.length === 0) {
                data.projects = [
                    { 
                        id: generateUniqueId(), 
                        title: 'E-commerce Platform', 
                        description: 'A responsive e-commerce solution with seamless payment integration and intuitive product management system.', 
                        tags: 'React,CSS,PHP', 
                        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80' 
                    },
                    { 
                        id: generateUniqueId(), 
                        title: 'Task Management App', 
                        description: 'A productivity-focused mobile application that helps users organize tasks with intuitive UI and real-time synchronization.', 
                        tags: 'JavaScript,React Native,UI/UX Design', 
                        image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80' 
                    },
                    { 
                        id: generateUniqueId(), 
                        title: 'AI-Powered Analytics Dashboard', 
                        description: 'An intelligent dashboard that visualizes complex data patterns and provides actionable insights through machine learning algorithms.', 
                        tags: 'JavaScript,Data Visualization,AI Integration', 
                        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80' 
                    }
                ];
            }
            
            if (data.services.length === 0) {
                data.services = [
                    { 
                        id: generateUniqueId(), 
                        title: 'Frontend Development', 
                        description: 'SEGO excels in creating responsive, interactive web interfaces using HTML, CSS, and JavaScript. His keen eye for detail ensures pixel-perfect implementations that work flawlessly across all devices.', 
                        tags: 'HTML5,CSS3,JavaScript,React', 
                        icon: 'fas fa-code' 
                    },
                    { 
                        id: generateUniqueId(), 
                        title: 'UI/UX Design', 
                        description: 'With a passion for creating intuitive user experiences, SEGO combines aesthetic sensibility with functional design principles to craft interfaces that are both beautiful and user-friendly.', 
                        tags: 'Wireframing,Prototyping,User Research', 
                        icon: 'fas fa-paint-brush' 
                    },
                    { 
                        id: generateUniqueId(), 
                        title: 'Backend Integration', 
                        description: "SEGO's growing expertise in PHP allows him to create full-stack solutions that seamlessly connect frontend interfaces with powerful backend functionality.", 
                        tags: 'PHP,API Integration,Database Design', 
                        icon: 'fas fa-server' 
                    }
                ];
            }
            
            savePortfolioData(data);
            return data;
        }

        // Admin Panel Functions
        function updateDashboardCounts() {
            const data = getPortfolioData();
            const projectCount = document.getElementById('project-count');
            const skillCount = document.getElementById('skill-count');
            const messageCount = document.getElementById('message-count');
            
            if (projectCount) projectCount.textContent = data.projects.length;
            if (skillCount) skillCount.textContent = data.services.length;
            if (messageCount) messageCount.textContent = data.messages.length;
        }

        function renderProjects() {
            const projectList = document.getElementById('project-list');
            if (!projectList) return;
            
            const data = getPortfolioData();
            projectList.innerHTML = '';
            
            data.projects.forEach(project => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${project.id}</td>
                    <td>${project.title}</td>
                    <td>${project.description.substring(0, 50)}...</td>
                    <td>${project.tags}</td>
                    <td><a href="${project.image}" target="_blank">View Image</a></td>
                    <td>
                        <button class="action-btn btn-edit" data-id="${project.id}"><i class="fas fa-edit"></i></button>
                        <button class="action-btn btn-delete" data-id="${project.id}"><i class="fas fa-trash"></i></button>
                    </td>
                `;
                projectList.appendChild(row);
            });
            
            addProjectEventListeners();
            AOS.refresh();
        }

        function renderSkills() {
            const skillList = document.getElementById('skill-list');
            if (!skillList) return;
            
            const data = getPortfolioData();
            skillList.innerHTML = '';
            
            data.services.forEach(service => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${service.id}</td>
                    <td>${service.title}</td>
                    <td>${service.description.substring(0, 50)}...</td>
                    <td>${service.tags}</td>
                    <td>${service.icon || 'None'}</td>
                    <td>
                        <button class="action-btn btn-edit" data-id="${service.id}"><i class="fas fa-edit"></i></button>
                        <button class="action-btn btn-delete" data-id="${service.id}"><i class="fas fa-trash"></i></button>
                    </td>
                `;
                skillList.appendChild(row);
            });
            
            addSkillEventListeners();
            AOS.refresh();
        }

        function renderMessages() {
            const messageList = document.getElementById('message-list');
            if (!messageList) return;
            
            const data = getPortfolioData();
            messageList.innerHTML = '';
            
            data.messages.forEach(message => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${message.id}</td>
                    <td>${message.name}</td>
                    <td>${message.email}</td>
                    <td>${message.subject || 'None'}</td>
                    <td>${message.message.substring(0, 50)}...</td>
                    <td>
                        <button class="action-btn btn-view" data-id="${message.id}"><i class="fas fa-eye"></i></button>
                        <button class="action-btn btn-delete" data-id="${message.id}"><i class="fas fa-trash"></i></button>
                    </td>
                `;
                messageList.appendChild(row);
            });
            
            addMessageEventListeners();
            AOS.refresh();
        }

        // Portfolio Page Functions
        function renderPortfolioProjects() {
            const projectsGrid = document.getElementById('projects-grid');
            if (!projectsGrid) return;
            
            const data = getPortfolioData();
            projectsGrid.innerHTML = '';
            
            data.projects.forEach((project, index) => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';
                projectCard.setAttribute('data-aos', 'fade-up');
                projectCard.setAttribute('data-aos-delay', (100 + index * 100).toString());
                projectCard.innerHTML = `
                    <div class="project-img">
                        <img src="${project.image || 'https://via.placeholder.com/350x200'}" alt="${project.title}">
                    </div>
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div class="project-tags">
                            ${project.tags.split(',').map(tag => `<span>${tag.trim()}</span>`).join('')}
                        </div>
                    </div>
                `;
                projectsGrid.appendChild(projectCard);
            });
            
            AOS.refresh();
        }

        function renderPortfolioServices() {
            const servicesGrid = document.getElementById('services-grid');
            if (!servicesGrid) return;
            
            const data = getPortfolioData();
            servicesGrid.innerHTML = '';
            
            data.services.forEach((service, index) => {
                const serviceCard = document.createElement('div');
                serviceCard.className = 'service-card';
                serviceCard.setAttribute('data-aos', 'fade-up');
                serviceCard.setAttribute('data-aos-delay', (100 + index * 100).toString());
                serviceCard.innerHTML = `
                    <div class="service-icon">
                        <i class="${service.icon || 'fas fa-cog'}"></i>
                    </div>
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                    <div class="skill-tags">
                        ${service.tags.split(',').map(tag => `<span>${tag.trim()}</span>`).join('')}
                    </div>
                `;
                servicesGrid.appendChild(serviceCard);
            });
            
            AOS.refresh();
        }

        // Event Listeners
        function addProjectEventListeners() {
            document.querySelectorAll('.btn-edit[data-id]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const data = getPortfolioData();
                    const project = data.projects.find(p => p.id === id);
                    
                    if (project) {
                        document.getElementById('edit-project-id').value = project.id;
                        document.getElementById('edit-project-title').value = project.title;
                        document.getElementById('edit-project-description').value = project.description;
                        document.getElementById('edit-project-tags').value = project.tags;
                        document.getElementById('edit-project-image').value = project.image || '';
                        document.getElementById('edit-project-modal').style.display = 'flex';
                    }
                });
            });

            document.querySelectorAll('.btn-delete[data-id]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const data = getPortfolioData();
                    data.projects = data.projects.filter(p => p.id !== id);
                    savePortfolioData(data);
                    
                    renderProjects();
                    renderPortfolioProjects();
                    updateDashboardCounts();
                    showToast('Project deleted successfully.', false);
                });
            });
        }

        function addSkillEventListeners() {
            document.querySelectorAll('.btn-edit[data-id]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const data = getPortfolioData();
                    const service = data.services.find(s => s.id === id);
                    
                    if (service) {
                        document.getElementById('edit-skill-id').value = service.id;
                        document.getElementById('edit-skill-title').value = service.title;
                        document.getElementById('edit-skill-description').value = service.description;
                        document.getElementById('edit-skill-tags').value = service.tags;
                        document.getElementById('edit-skill-icon').value = service.icon || '';
                        document.getElementById('edit-skill-modal').style.display = 'flex';
                    }
                });
            });

            document.querySelectorAll('.btn-delete[data-id]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const data = getPortfolioData();
                    data.services = data.services.filter(s => s.id !== id);
                    savePortfolioData(data);
                    
                    renderSkills();
                    renderPortfolioServices();
                    updateDashboardCounts();
                    showToast('Skill deleted successfully.', false);
                });
            });
        }

        function addMessageEventListeners() {
            document.querySelectorAll('.btn-view[data-id]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const data = getPortfolioData();
                    const message = data.messages.find(m => m.id === id);
                    
                    if (message) {
                        const details = document.getElementById('message-details');
                        details.innerHTML = `
                            <p><strong>ID:</strong> ${message.id}</p>
                            <p><strong>Name:</strong> ${message.name}</p>
                            <p><strong>Email:</strong> ${message.email}</p>
                            <p><strong>Subject:</strong> ${message.subject || 'None'}</p>
                            <p><strong>Message:</strong> ${message.message}</p>
                        `;
                        document.getElementById('view-message-modal').style.display = 'flex';
                    }
                });
            });

            document.querySelectorAll('.btn-delete[data-id]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const data = getPortfolioData();
                    data.messages = data.messages.filter(m => m.id !== id);
                    savePortfolioData(data);
                    
                    renderMessages();
                    updateDashboardCounts();
                    showToast('Message deleted successfully.', false);
                });
            });
        }

        // Toast Notification
        function showToast(message, isError) {
            const toast = document.getElementById('toast');
            if (toast) {
                toast.textContent = message;
                toast.className = 'toast' + (isError ? ' error' : '');
                toast.style.display = 'block';
                setTimeout(() => {
                    toast.style.display = 'none';
                }, 3000);
            }
        }

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {                  initializeData();         
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               const adminLink = document.getElementById('adminLink');                                                                                         if (adminLink) {                adminLink.addEventListener('click', function(e) {                    e.preventDefault();                document.getElementById('loginPage').style.display = 'flex';                    document.getElementById('portfolioPage').style.display = 'none';                });            }                    const loginForm = document.getElementById('loginForm');            if (loginForm) {                loginForm.addEventListener('submit', function(e) {                    e.preventDefault();                    const username = document.getElementById('username').value;                    const password = document.getElementById('password').value;                            if (username === 'rsymer' && password === 'qemy4308062024') {                        document.getElementById('loginPage').style.display = 'none';                        document.getElementById('adminPanel').style.display = 'flex';                     showToast('Login successful!', false);
                        
                      
                        renderProjects();
                        renderSkills();
                        renderMessages();
                        updateDashboardCounts();
                    } else {
                        showToast('Invalid username or password.', true);
                    }
                });
            }

            // Logout Functionality
            const logoutBtn = document.getElementById('logoutBtn');            if (logoutBtn) {                logoutBtn.addEventListener('click', function(e) {                    e.preventDefault();                    document.getElementById('loginPage').style.display = 'none';                    document.getElementById('adminPanel').style.display = 'none';                 document.getElementById('portfolioPage').style.display = 'block';                    showToast('Logged out successfully.', false);
                });
            }

            // Menu Navigation
            const menuItems = document.querySelectorAll('.menu-item');
            const sections = document.querySelectorAll('.content-section');
            
            menuItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (this.id === 'logoutBtn') return;
                    
                    menuItems.forEach(i => i.classList.remove('active'));
                    this.classList.add('active');
                    
                    const sectionId = this.getAttribute('data-section');
                    sections.forEach(section => {
                        section.style.display = section.id === sectionId ? 'block' : 'none';
                    });
                    
                    AOS.refresh();
                });
            });

            // Add Project Form
            const addProjectForm = document.getElementById('add-project-form');
            if (addProjectForm) {
                addProjectForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const title = document.getElementById('project-title').value.trim();
                    const description = document.getElementById('project-description').value.trim();
                    const tags = document.getElementById('project-tags').value.trim();
                    const image = document.getElementById('project-image').value.trim();
                    
                    if (title && description) {
                        const data = getPortfolioData();
                        data.projects.push({
                            id: generateUniqueId(),
                            title,
                            description,
                            tags,
                            image
                        });
                        
                        savePortfolioData(data);
                        renderProjects();
                        renderPortfolioProjects();
                        updateDashboardCounts();
                        
                        document.getElementById('add-project-modal').style.display = 'none';
                        addProjectForm.reset();
                        showToast('Project added successfully.', false);
                    } else {
                        showToast('Please fill in all required fields.', true);
                    }
                });
            }

            // Edit Project Form
            const editProjectForm = document.getElementById('edit-project-form');
            if (editProjectForm) {
                editProjectForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const id = document.getElementById('edit-project-id').value;
                    const title = document.getElementById('edit-project-title').value.trim();
                    const description = document.getElementById('edit-project-description').value.trim();
                    const tags = document.getElementById('edit-project-tags').value.trim();
                    const image = document.getElementById('edit-project-image').value.trim();
                    
                    if (title && description) {
                        const data = getPortfolioData();
                        data.projects = data.projects.map(p => 
                            p.id === id ? { id, title, description, tags, image } : p
                        );
                        
                        savePortfolioData(data);
                        renderProjects();
                        renderPortfolioProjects();
                        updateDashboardCounts();
                        
                        document.getElementById('edit-project-modal').style.display = 'none';
                        showToast('Project updated successfully.', false);
                    } else {
                        showToast('Please fill in all required fields.', true);
                    }
                });
            }

            // Add Skill Form
            const addSkillForm = document.getElementById('add-skill-form');
            if (addSkillForm) {
                addSkillForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const title = document.getElementById('skill-title').value.trim();
                    const description = document.getElementById('skill-description').value.trim();
                    const tags = document.getElementById('skill-tags').value.trim();
                    const icon = document.getElementById('skill-icon').value.trim();
                    
                    if (title && description) {
                        const data = getPortfolioData();
                        data.services.push({
                            id: generateUniqueId(),
                            title,
                            description,
                            tags,
                            icon
                        });
                        
                        savePortfolioData(data);
                        renderSkills();
                        renderPortfolioServices();
                        updateDashboardCounts();
                        
                        document.getElementById('add-skill-modal').style.display = 'none';
                        addSkillForm.reset();
                        showToast('Skill added successfully.', false);
                    } else {
                        showToast('Please fill in all required fields.', true);
                    }
                });
            }

            // Edit Skill Form
            const editSkillForm = document.getElementById('edit-skill-form');
            if (editSkillForm) {
                editSkillForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const id = document.getElementById('edit-skill-id').value;
                    const title = document.getElementById('edit-skill-title').value.trim();
                    const description = document.getElementById('edit-skill-description').value.trim();
                    const tags = document.getElementById('edit-skill-tags').value.trim();
                    const icon = document.getElementById('edit-skill-icon').value.trim();
                    
                    if (title && description) {
                        const data = getPortfolioData();
                        data.services = data.services.map(s => 
                            s.id === id ? { id, title, description, tags, icon } : s
                        );
                        
                        savePortfolioData(data);
                        renderSkills();
                        renderPortfolioServices();
                        updateDashboardCounts();
                        
                        document.getElementById('edit-skill-modal').style.display = 'none';
                        showToast('Skill updated successfully.', false);
                    } else {
                        showToast('Please fill in all required fields.', true);
                    }
                });
            }

            // Contact Form Submission
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const name = this.querySelector('input[name="name"]').value.trim();
                    const email = this.querySelector('input[name="email"]').value.trim();
                    const subject = this.querySelector('input[name="subject"]').value.trim();
                    const message = this.querySelector('textarea[name="message"]').value.trim();
                    
                    if (name && email && message) {
                        const data = getPortfolioData();
                        data.messages.push({
                            id: generateUniqueId(),
                            name,
                            email,
                            subject,
                            message,
                            timestamp: new Date().toISOString()
                        });
                        
                        savePortfolioData(data);
                        
                        // Show success toast
                        showToast('Message sent successfully!', false);
                        
                        // Reset form
                        this.reset();
                    } else {
                        showToast('Please fill in all required fields.', true);
                    }
                });
            }

            // Modal Controls
            const addProjectBtn = document.getElementById('add-project-btn');
            if (addProjectBtn) {
                addProjectBtn.addEventListener('click', () => {
                    document.getElementById('add-project-modal').style.display = 'flex';
                });
            }

            const addSkillBtn = document.getElementById('add-skill-btn');
            if (addSkillBtn) {
                addSkillBtn.addEventListener('click', () => {
                    document.getElementById('add-skill-modal').style.display = 'flex';
                });
            }

            document.querySelectorAll('.close-modal').forEach(btn => {
                btn.addEventListener('click', () => {
                    btn.closest('.modal').style.display = 'none';
                });
            });

            // Portfolio Page Functionality
            // Header scroll effect
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // Mobile menu toggle
            const mobileToggle = document.querySelector('.mobile-toggle');
            const navLinks = document.querySelector('.nav-links');

            if (mobileToggle && navLinks) {
                mobileToggle.addEventListener('click', function() {
                    navLinks.classList.toggle('active');
                });
            }

            // Smooth scrolling
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 70,
                            behavior: 'smooth'
                        });

                        if (navLinks && navLinks.classList.contains('active')) {
                            navLinks.classList.remove('active');
                        }
                    }
                });
            });

            // Typewriter effect
            function typeWriterInline(element, speed, delay) {
                if (!element) return;
                const originalText = element.innerHTML;
                element.innerHTML = originalText;
                element.style.width = '0';
                element.classList.add('typewriter');

                setTimeout(function() {
                    let width = 0;
                    const fullWidth = 100;
                    const typing = setInterval(function() {
                        if (width < fullWidth) {
                            width += 2;
                            element.style.width = width + '%';
                            if (width >= fullWidth) {
                                element.classList.add('typing');
                            }
                        } else {
                            clearInterval(typing);
                        }
                    }, speed);
                }, delay);
            }

            const nameElement = document.getElementById('name-text');
            const titleElement = document.getElementById('title-text');
            const taglineElement = document.getElementById('tagline-text');

            typeWriterInline(nameElement, 40, 50);
            typeWriterInline(titleElement, 25, 1800);
            typeWriterInline(taglineElement, 15, 3500);

            // 3D Background with Three.js - Enhanced Animation
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ 
                canvas: document.getElementById('hero-canvas'), 
                alpha: true,
                antialias: true 
            });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // Create particles with enhanced geometry
            const particlesGeometry = new THREE.BufferGeometry();
            const particlesCount = 8000; // Increased number of particles
            const posArray = new Float32Array(particlesCount * 3);
            const colorArray = new Float32Array(particlesCount * 3);

            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * 10;
                // Add some color variation
                colorArray[i] = Math.random();
            }

            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

            // Create different particle materials for variety
            const particleMaterials = [
                new THREE.PointsMaterial({
                    size: 0.008,
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.8,
                    blending: THREE.AdditiveBlending,
                    sizeAttenuation: true
                }),
                new THREE.PointsMaterial({
                    size: 0.005,
                    color: 0x64ffda,
                    transparent: true,
                    opacity: 0.6,
                    blending: THREE.AdditiveBlending,
                    sizeAttenuation: true
                }),
                new THREE.PointsMaterial({
                    size: 0.012,
                    color: 0xccd6f6,
                    transparent: true,
                    opacity: 0.4,
                    blending: THREE.AdditiveBlending,
                    sizeAttenuation: true
                })
            ];

            // Create multiple particle systems
            const particleSystems = particleMaterials.map(material => {
                const geometry = particlesGeometry.clone();
                const particles = new THREE.Points(geometry, material);
                scene.add(particles);
                return particles;
            });

            camera.position.z = 3;

            let mouseX = 0;
            let mouseY = 0;
            let targetMouseX = 0;
            let targetMouseY = 0;

            function onDocumentMouseMove(event) {
                targetMouseX = (event.clientX - window.innerWidth / 2) / 50;
                targetMouseY = (event.clientY - window.innerHeight / 2) / 50;
            }

            document.addEventListener('mousemove', onDocumentMouseMove);

            const clock = new THREE.Clock();

            function animate() {
                requestAnimationFrame(animate);

                const elapsedTime = clock.getElapsedTime();

                mouseX += (targetMouseX - mouseX) * 0.05;
                mouseY += (targetMouseY - mouseY) * 0.05;
 // Back to portfolio button
            backToPortfolioBtn.addEventListener('click', function(e) {
                e.preventDefault();
                loginPage.style.display = 'none';
                portfolioPage.style.display = 'block';
            });
                // Animate each particle system with different parameters
                particleSystems.forEach((particles, index) => {
                    particles.rotation.y = elapsedTime * 0.1 * (index + 1);
                    particles.rotation.x = elapsedTime * 0.05 * (index + 1);
                    
                    particles.rotation.y += (mouseX - particles.rotation.y) * 0.02;
                    particles.rotation.x += (mouseY - particles.rotation.x) * 0.02;

                    // Add pulsing effect
                    const pulse = 1 + Math.sin(elapsedTime * (0.5 + index * 0.2)) * 0.1;
                    particles.scale.set(pulse, pulse, pulse);
                });

                renderer.render(scene, camera);
            }

            animate();

            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            });

            // Render portfolio data
            renderPortfolioProjects();
            renderPortfolioServices();
        });
    