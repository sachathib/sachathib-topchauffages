# Guide de Déploiement - Topchauffages

## Problème : Erreur de connexion en production

Si vous obtenez une erreur de connexion après avoir hébergé le site, voici les étapes à suivre :

## 1. Vérifier que le serveur Node.js est démarré

Le site nécessite un serveur Node.js pour fonctionner. Assurez-vous que :

- Le serveur `server.js` est démarré sur votre hébergement
- Le serveur écoute sur le bon port (par défaut 3000, mais peut varier selon votre hébergeur)

### Commandes pour démarrer le serveur :

```bash
npm install
npm start
```

ou

```bash
node server.js
```

## 2. Configuration du port

Certains hébergeurs (comme Heroku, Railway, etc.) utilisent une variable d'environnement `PORT`. Vérifiez que votre `server.js` utilise :

```javascript
const PORT = process.env.PORT || 3000;
```

## 3. Vérifier les routes API

Assurez-vous que votre hébergeur permet les requêtes POST vers `/api/order`. Certains hébergeurs nécessitent une configuration spéciale pour les routes API.

## 4. Hébergeurs recommandés

### Option 1 : Heroku
1. Créez un compte sur Heroku
2. Installez Heroku CLI
3. Créez un fichier `Procfile` avec : `web: node server.js`
4. Déployez avec `git push heroku main`

### Option 2 : Railway
1. Créez un compte sur Railway
2. Connectez votre repository GitHub
3. Railway détectera automatiquement Node.js
4. Configurez les variables d'environnement si nécessaire

### Option 3 : VPS (Serveur dédié)
1. Installez Node.js sur votre serveur
2. Utilisez PM2 pour gérer le processus : `pm2 start server.js`
3. Configurez un reverse proxy (Nginx) pour rediriger vers le port Node.js

## 5. Variables d'environnement

Créez un fichier `.env` sur votre hébergement avec :

```
PORT=3000
EMAIL_USER=topchauffages@outlook.fr
EMAIL_PASS=votre_mot_de_passe
```

**Important :** Ne commitez jamais le fichier `.env` dans Git ! Ajoutez-le au `.gitignore`.

## 6. Vérifier les logs

En cas d'erreur, consultez les logs de votre serveur pour identifier le problème :

```bash
# Si vous utilisez PM2
pm2 logs

# Sinon, vérifiez les logs de votre hébergeur
```

## 7. Test de l'API

Testez si l'API fonctionne en accédant à :
- `https://votre-domaine.com/api/order` (devrait retourner une erreur 404 ou 405, pas une erreur de connexion)

Si vous obtenez une erreur de connexion, le serveur n'est pas démarré ou n'est pas accessible.

## 8. Configuration CORS

Si vous avez des problèmes CORS, vérifiez que `server.js` inclut :

```javascript
app.use(cors());
```

## Support

Si le problème persiste, vérifiez :
1. Les logs du serveur
2. La console du navigateur (F12)
3. Que toutes les dépendances sont installées (`npm install`)
4. Que le port est correctement configuré

