FROM nginx:1.27-alpine

# Remove a página padrão do nginx
RUN rm -rf /usr/share/nginx/html/*

COPY index.html blog.html /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
