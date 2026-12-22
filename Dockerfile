# 1. Image de base avec Node.js et npm
FROM node:22-alpine

# 2. Dossier de travail dans l'image
WORKDIR /app

# 3. Copier d'abord les fichiers de dépendances
COPY package*.json ./

# 4. Installer les dépendances de production
RUN npm install --omit=dev

# 5. Copier le code source
COPY . .

# 6. Documenter le port utilisé
EXPOSE 3000

# 7. Commande lancée au démarrage du conteneur
CMD ["node", "app.js"]
