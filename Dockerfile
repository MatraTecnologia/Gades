FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html blog.html hero-1.jpg hero-2.jpg hero-3.jpg /usr/share/nginx/html/
EXPOSE 80
