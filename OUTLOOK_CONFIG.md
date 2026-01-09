# Configuration Outlook pour l'envoi d'emails

## Problème de connexion avec Outlook

Si vous rencontrez une erreur de connexion avec Outlook, voici plusieurs solutions :

## Solution 1 : Configuration SMTP directe (Recommandée)

Remplacez la configuration dans `server.js` (lignes 14-24) par :

```javascript
const transporter = nodemailer.createTransport({
    host: 'smtp-mail.outlook.com',
    port: 587,
    secure: false, // true pour 465, false pour les autres ports
    auth: {
        user: process.env.EMAIL_USER || 'votre-email@outlook.com',
        pass: process.env.EMAIL_PASS || 'votre-mot-de-passe'
    },
    tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: false
    }
});
```

## Solution 2 : Vérifier vos identifiants

1. **Assurez-vous que votre mot de passe est correct**
2. **Vérifiez que vous utilisez bien votre adresse Outlook complète** (ex: nom@outlook.com ou nom@outlook.fr)
3. **Si vous avez l'authentification à deux facteurs activée**, vous devez créer un "Mot de passe d'application" :
   - Allez sur https://account.microsoft.com/security
   - Activez la validation en 2 étapes
   - Créez un mot de passe d'application
   - Utilisez ce mot de passe dans la configuration

## Solution 3 : Configuration avec port 465 (SSL)

Si le port 587 ne fonctionne pas :

```javascript
const transporter = nodemailer.createTransport({
    host: 'smtp-mail.outlook.com',
    port: 465,
    secure: true, // true pour le port 465
    auth: {
        user: process.env.EMAIL_USER || 'votre-email@outlook.com',
        pass: process.env.EMAIL_PASS || 'votre-mot-de-passe'
    }
});
```

## Solution 4 : Utiliser un fichier .env

Créez un fichier `.env` à la racine du projet :

```
EMAIL_USER=votre-email@outlook.com
EMAIL_PASS=votre-mot-de-passe
PORT=3000
```

Et assurez-vous d'installer le package `dotenv` :

```bash
npm install dotenv
```

Puis ajoutez en haut de `server.js` :

```javascript
require('dotenv').config();
```

## Test de la configuration

Pour tester si votre configuration fonctionne, vous pouvez ajouter ce code temporaire dans `server.js` :

```javascript
// Test de connexion (à supprimer après test)
transporter.verify(function(error, success) {
    if (error) {
        console.log('❌ Erreur de connexion email:', error);
    } else {
        console.log('✅ Serveur email prêt à envoyer des messages');
    }
});
```

## Erreurs courantes

### "Invalid login"
- Vérifiez votre email et mot de passe
- Assurez-vous qu'il n'y a pas d'espaces avant/après
- Essayez de vous connecter manuellement à Outlook pour vérifier

### "Connection timeout"
- Vérifiez votre connexion internet
- Vérifiez si votre pare-feu bloque le port 587
- Essayez le port 465 avec `secure: true`

### "Authentication failed"
- Activez la validation en 2 étapes et créez un mot de passe d'application
- Ou désactivez temporairement la validation en 2 étapes pour tester

## Besoin d'aide ?

Si rien ne fonctionne, vous pouvez aussi utiliser un service tierce comme :
- SendGrid
- Mailgun
- Amazon SES

Mais la configuration SMTP directe devrait fonctionner avec Outlook.

