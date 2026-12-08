FROM nginx:1.27-alpine

# Remove a página padrão do nginx
RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html blog.html /usr/share/nginx/html/

# Mesma porta local e no Easypanel (Proxy Port = 80)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
