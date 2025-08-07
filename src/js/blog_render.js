export default function renderBlogCard(blogs) {
    console.log(blogs);
    let htmlsc = blogs.map(function (blog) {
        return `
            <div class="blog__card">
                <div class="card__img"></div>
                <div class="blog__card__info">
                    <p class="p-middle"
                        style="color: var(--gray-500); text-align: start;">Dec
                        18, 2020 • 5 min read
                    </p>
                    <strong>Simple Design Tips for Crafting Better UI
                        Cards</strong>
                    <p class="p-middle"
                        style="color: var(--gray-500); text-align: start;">It’s
                        a situation every
                        designer knows; we work on a feature, we release
                        it, but always we say to ourselves:</p>
                    <a href="./blog_detail.html"
                        style="text-decoration: none; color: var(--primary-500); text-align: center;">Read
                        More </a>
                </div>
            </div>
        `;
    });

    let htmlc = htmlsc.join('');
    const blogGroup = document.getElementById('blog__group');
    blogGroup.innerHTML = htmlc;
}