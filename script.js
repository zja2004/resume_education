// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    animatePageLoad();
    
    // 添加技能标签点击效果
    addSkillTagInteractions();
    
    // 添加照片点击放大功能
    addPhotoZoomFunction();
    
    // 添加打印功能
    addPrintFunction();
    
    // 添加滚动动画效果
    addScrollAnimations();
    
    // 添加主题切换功能
    addThemeToggle();
});

// 页面加载动画
function animatePageLoad() {
    const container = document.querySelector('.container');
    const sections = document.querySelectorAll('.section');
    const header = document.querySelector('.header');
    
    // 初始状态
    container.style.opacity = '0';
    container.style.transform = 'translateY(50px)';
    
    // 动画效果
    setTimeout(() => {
        container.style.transition = 'all 0.8s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
        
        // 依次显示各个部分
        header.style.opacity = '0';
        header.style.transform = 'translateY(-30px)';
        header.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 200);
        
        // 依次显示各个section
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, 400 + index * 150);
        });
    }, 100);
}

// 技能标签交互效果
function addSkillTagInteractions() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach(tag => {
        // 点击效果
        tag.addEventListener('click', function() {
            // 添加点击动画
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            }, 100);
            
            // 显示技能描述（模拟功能）
            showSkillDescription(this.textContent);
        });
        
        // 鼠标悬停效果增强
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(2deg)';
            this.style.boxShadow = '0 5px 15px rgba(34, 139, 34, 0.3)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.boxShadow = 'none';
        });
    });
}

// 显示技能描述
function showSkillDescription(skillName) {
    const descriptions = {
        'JavaScript': '熟练掌握JavaScript编程，能够开发交互式网页应用',
        'HTML/CSS': '精通HTML5和CSS3，能够创建响应式网页设计',
        '网页开发': '具备完整的前端开发能力，从设计到实现',
        '生物信息学': '结合编程技能处理生物数据，进行数据分析',
        '数理化教学': '具有丰富的数理化教学经验，能够深入浅出地讲解复杂概念',
        'A-level课程': '熟悉A-level课程体系，能够进行专业的国际课程辅导',
        '科研指导': '具备科研项目指导经验，能够培养学生的研究能力',
        '多媒体教学': '善于运用技术手段创新教学方式，提高教学效果',
        '普通话二甲': '语言表达能力强，发音标准',
        '英语CET-6 (563分)': '英语水平良好，能够进行双语教学',
        '雅思6.0': '具备国际化教学能力'
    };
    
    const description = descriptions[skillName] || '这是一项重要的技能';
    
    // 创建提示框
    const tooltip = document.createElement('div');
    tooltip.className = 'skill-tooltip';
    tooltip.textContent = description;
    tooltip.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--seu-green);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        max-width: 300px;
        text-align: center;
        font-size: 0.9em;
        line-height: 1.4;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(tooltip);
    
    // 显示动画
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);
    
    // 3秒后自动消失
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(tooltip);
        }, 300);
    }, 3000);
}

// 照片点击放大功能
function addPhotoZoomFunction() {
    const profilePhoto = document.querySelector('.profile-photo');
    
    profilePhoto.addEventListener('click', function() {
        // 创建放大遮罩
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0,0,0,0.8);
            z-index: 1000;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        // 创建放大的照片
        const zoomedPhoto = document.createElement('img');
        zoomedPhoto.src = this.src;
        zoomedPhoto.alt = this.alt;
        zoomedPhoto.style.cssText = `
            max-width: 80vw;
            max-height: 80vh;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            transform: scale(0.8);
            transition: transform 0.3s ease;
        `;
        
        overlay.appendChild(zoomedPhoto);
        document.body.appendChild(overlay);
        
        // 显示动画
        setTimeout(() => {
            overlay.style.opacity = '1';
            zoomedPhoto.style.transform = 'scale(1)';
        }, 10);
        
        // 点击关闭
        overlay.addEventListener('click', function() {
            overlay.style.opacity = '0';
            zoomedPhoto.style.transform = 'scale(0.8)';
            setTimeout(() => {
                document.body.removeChild(overlay);
            }, 300);
        });
    });
}

// 添加打印功能
function addPrintFunction() {
    // 创建打印按钮
    const printButton = document.createElement('button');
    printButton.innerHTML = '🖨️ 打印简历';
    printButton.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--seu-green);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 0.9em;
        font-weight: bold;
        box-shadow: 0 5px 15px rgba(34, 139, 34, 0.3);
        transition: all 0.3s ease;
        z-index: 100;
    `;
    
    printButton.addEventListener('mouseenter', function() {
        this.style.background = 'var(--seu-dark-green)';
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 8px 20px rgba(34, 139, 34, 0.4)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.background = 'var(--seu-green)';
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(34, 139, 34, 0.3)';
    });
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printButton);
}

// 滚动动画效果
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // 为所有证书项添加观察
    const certItems = document.querySelectorAll('.cert-item');
    certItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        observer.observe(item);
    });
    
    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// 主题切换功能
function addThemeToggle() {
    // 创建主题切换按钮
    const themeButton = document.createElement('button');
    themeButton.innerHTML = '🌙';
    themeButton.title = '切换深色模式';
    themeButton.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--seu-gold);
        color: var(--text-dark);
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2em;
        box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
        transition: all 0.3s ease;
        z-index: 100;
    `;
    
    let isDarkMode = false;
    
    themeButton.addEventListener('click', function() {
        isDarkMode = !isDarkMode;
        
        if (isDarkMode) {
            // 切换到深色模式
            document.documentElement.style.setProperty('--background', '#1a1a1a');
            document.documentElement.style.setProperty('--text-dark', '#ffffff');
            document.documentElement.style.setProperty('--text-light', '#cccccc');
            document.documentElement.style.setProperty('--seu-light-gold', '#2a2a2a');
            document.documentElement.style.setProperty('--seu-light-green', '#2d3d2d');
            this.innerHTML = '☀️';
            this.title = '切换浅色模式';
        } else {
            // 切换回浅色模式
            document.documentElement.style.setProperty('--background', '#FFFFFF');
            document.documentElement.style.setProperty('--text-dark', '#2C3E50');
            document.documentElement.style.setProperty('--text-light', '#34495E');
            document.documentElement.style.setProperty('--seu-light-gold', '#FFFACD');
            document.documentElement.style.setProperty('--seu-light-green', '#90EE90');
            this.innerHTML = '🌙';
            this.title = '切换深色模式';
        }
    });
    
    themeButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(15deg)';
    });
    
    themeButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
    
    document.body.appendChild(themeButton);
}

// 添加键盘快捷键
document.addEventListener('keydown', function(e) {
    // Ctrl + P 打印
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        window.print();
    }
    
    // Ctrl + D 切换主题
    if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        const themeButton = document.querySelector('button[title*="模式"]');
        if (themeButton) {
            themeButton.click();
        }
    }
});

// 添加联系方式点击复制功能
document.addEventListener('DOMContentLoaded', function() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        const text = item.textContent.trim();
        if (text.includes('@') || text.includes('+86')) {
            item.style.cursor = 'pointer';
            item.title = '点击复制到剪贴板';
            
            item.addEventListener('click', function() {
                const textToCopy = text.replace(/📱|📧|📍/, '').trim();
                
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(textToCopy).then(() => {
                        showCopySuccess(this);
                    });
                } else {
                    // 备用方案
                    const textarea = document.createElement('textarea');
                    textarea.value = textToCopy;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    showCopySuccess(this);
                }
            });
        }
    });
});

// 显示复制成功提示
function showCopySuccess(element) {
    const originalContent = element.innerHTML;
    element.innerHTML = originalContent.replace(/📱|📧/, '✅');
    element.style.background = 'rgba(34, 139, 34, 0.2)';
    
    setTimeout(() => {
        element.innerHTML = originalContent;
        element.style.background = 'transparent';
    }, 1000);
}