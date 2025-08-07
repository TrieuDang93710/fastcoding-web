import { addClass } from './js/header.js';
import { fetchNews } from './api/news.js';
import { fetchProject } from './api/project.js';
import { fetchBlog } from './api/blog.js';
import { innerHTMLEducation, innerHTMLHistory } from './js/work.js';

addClass();
fetchNews();
fetchProject();
fetchBlog();
innerHTMLEducation();
innerHTMLHistory();