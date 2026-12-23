// 页面加载完成后执行
document.addEventListener("DOMContentLoaded", function () {

    console.log("都江堰旅游攻略网站加载成功！");

    // 获取所有导航链接
    const navLinks = document.querySelectorAll(".nav-inner a");

    // 获取所有页面区域
    const pages = document.querySelectorAll(".page-view");

    // 切换页面
    function showPage(pageId) {

        // 隐藏所有页面
        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        // 显示目标页面
        const targetPage = document.getElementById(pageId);

        if (targetPage) {
            targetPage.classList.add("active");
        }

        // 更新导航栏选中状态
        navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.dataset.page === pageId) {
                link.classList.add("active");
            }
        });

        // 切换页面后回到顶部
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        console.log("当前浏览栏目：" + pageId);
    }

    // 监听导航点击
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const pageId = link.dataset.page;

            showPage(pageId);

            // 更新浏览器地址栏的栏目标识
            history.replaceState(null, "", "#" + pageId);

        });

    });

    // 根据网址中的栏目标识决定初始页面
    const initialPage = window.location.hash.replace("#", "");

    const pageExists = Array.from(pages).some(function (page) {
        return page.id === initialPage;
    });

    showPage(pageExists ? initialPage : "home");

});