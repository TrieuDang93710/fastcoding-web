import url from "../constant.js";
import renderBlogCard from '../js/blog_render.js';

export function fetchBlog() {
    fetch(`${url}/blogs`)
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {
            let blogs = data.data;
            console.log('blogs: ', blogs);
            renderBlogCard(blogs);
        })
        .catch(function (err) {
            console.log(err);
        })
}