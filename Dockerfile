# image nginx serveur web 
FROM nginx:alpine

#on copie depuis mon project vers le dossier de nginx sur docker
COPY . /usr/share/nginx/html

# on prend le port 80
EXPOSE 80

# commande de lancement de nginx daemon off force nginx a rester au premier plan 
# pour etre vue par docker sinon docker coupe
CMD ["nginx", "-g", "daemon off;"]