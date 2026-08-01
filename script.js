(function () {
  'use strict';

  // --- 返回顶部按钮 ---
  const backToTop = document.getElementById('backToTop');
  const toggleBackToTop = () => {
    if (window.scrollY > 1200) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  };
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 顶部进度条 ---
  const progressBar = document.querySelector('.progress-bar');
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
  };

  // --- 滚动监听（节流） ---
  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        toggleBackToTop();
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- TOC 目录高亮（IntersectionObserver） ---
  const tocLinks = Array.from(document.querySelectorAll('.toc__link'));
  const sectionMap = new Map();
  tocLinks.forEach(link => {
    const id = link.getAttribute('data-target')?.replace('#', '');
    if (!id) return;
    const sec = document.getElementById(id);
    if (sec) sectionMap.set(sec, link);
  });
  const sections = Array.from(sectionMap.keys());
  let activeLink = tocLinks[0] || null;
  const setActive = (link) => {
    if (activeLink && activeLink !== link) activeLink.classList.remove('active');
    if (link) link.classList.add('active');
    activeLink = link;
  };
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleEntries.length > 0) {
          const topSection = visibleEntries[0].target;
          setActive(sectionMap.get(topSection) || activeLink);
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach(sec => observer.observe(sec));
  } else if (tocLinks.length) setActive(tocLinks[0]);

  // --- reveal 元素入场动画（IntersectionObserver） ---
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // --- 汉堡菜单（移动端侧边栏展开/收起） ---
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('sidebarOverlay');
  const closeSidebar = () => {
    document.body.classList.remove('sidebar-open');
    if (hamburger) hamburger.classList.remove('is-active');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
  };
  const openSidebar = () => {
    document.body.classList.add('sidebar-open');
    if (hamburger) hamburger.classList.add('is-active');
    if (overlay) overlay.setAttribute('aria-hidden', 'false');
  };
  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (document.body.classList.contains('sidebar-open')) closeSidebar();
      else openSidebar();
    });
  }
  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }
  // 点击目录链接后自动收起
  document.querySelectorAll('.toc__link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) closeSidebar();
    });
  });
  // ESC 关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('sidebar-open')) closeSidebar();
  });
  // 窗口变大到桌面端时重置
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && document.body.classList.contains('sidebar-open')) closeSidebar();
  });
})();
