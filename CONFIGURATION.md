# Configuration de l'envoi d'emails

## 📧 Comment configurer l'envoi automatique d'emails

Le système est déjà configuré pour envoyer automatiquement un email avec :
- ✅ Les détails de la commande
- ✅ Le RIB (IBAN, BIC, bénéficiaire)
- ✅ La référence unique à indiquer lors du virement

### Étape 1 : Configurer vos informations bancaires

Éditez le fichier `server.js` aux lignes 24-30 et remplacez par vos vraies informations :

```javascript
const BANK_DETAILS = {
    iban: 'FR76 XXXX XXXX XXXX XXXX XXXX XXX',  // Votre IBAN
    bic: 'XXXXXXXXXXX',                          // Votre BIC
    titulaire: 'BOIS DE CHAUFFAGE SARL',        // Nom du titulaire du compte
    referencePrefix: 'BOIS-'                     // Préfixe pour les références
};
```

### Étape 2 : Configurer Gmail (recommandé)

#### Option A : Avec un mot de passe d'application (recommandé)

1. Activez la validation en 2 étapes sur votre compte Google
2. Allez dans votre compte Google > Sécurité
3. Dans "Connexion à Google", trouvez "Mots de passe des applications"
4. Créez un nouveau mot de passe d'application
5. Utilisez ce mot de passe dans la configuration

Créez un fichier `.env` à la racine du projet :

```
EMAIL_USER=votre-email@gmail.com
EMAIL_PASS=votre-mot-de-passe-application
PORT=3000
```

#### Option B : Modifier directement dans server.js

Ouvrez `server.js` et modifiez les lignes 19-20 :

```javascript
auth: {
    user: 'votre-email@gmail.com',
    pass: 'votre-mot-de-passe-application'
}
```

### Étape 3 : Autres services email

#### Outlook/Hotmail
Dans `server.js`, remplacez :
```javascript
const transporter = nodemailer.createTransport({
    service: 'hotmail',
    auth: {
        user: 'votre-email@outlook.com',
        pass: 'votre-mot-de-passe'
    }
});
```

#### Yahoo
```javascript
const transporter = nodemailer.createTransport({
    service: 'yahoo',
    auth: {
        user: 'votre-email@yahoo.com',
        pass: 'votre-mot-de-passe'
    }
});
```

#### Serveur SMTP personnalisé
```javascript
const transporter = nodemailer.createTransport({
    host: 'smtp.votreserveur.com',
    port: 587,
    secure: false,
    auth: {
        user: 'votre-email@domaine.com',
        pass: 'votre-mot-de-passe'
    }
});
```

### Étape 4 : Installer les dépendances

Si ce n'est pas déjà fait :
```bash
npm install
```

### Étape 5 : Démarrer le serveur

```bash
npm start
```

Le serveur sera accessible sur `http://localhost:3000`

### Étape 6 : Tester

1. Ouvrez votre site
2. Ajoutez des produits au panier
3. Remplissez le formulaire de commande
4. Cliquez sur "Confirmer la commande"
5. L'email sera automatiquement envoyé à l'adresse indiquée dans le formulaire

## 🔍 Ce qui se passe automatiquement

1. Quand un client clique sur "Confirmer la commande", le formulaire est envoyé au serveur
2. Le serveur génère une référence unique (ex: BOIS-1234567890-123)
3. Un email HTML est créé avec :
   - La référence de commande
   - Tous les détails de la commande (articles, quantités, prix)
   - L'adresse de livraison
   - **Les informations bancaires (RIB)**
   - **La référence à indiquer lors du virement**
4. L'email est envoyé au client
5. Une copie peut être envoyée à votre adresse email (optionnel)

## ⚠️ Important

- Ne commitez jamais votre fichier `.env` avec vos mots de passe
- Utilisez un mot de passe d'application pour Gmail, pas votre mot de passe principal
- En production, utilisez des variables d'environnement sécurisées

## 🚀 Mise en production

Pour mettre en production (sur un serveur), assurez-vous de :
1. Configurer les variables d'environnement sur votre serveur
2. Utiliser HTTPS pour sécuriser les communications
3. Configurer un domaine personnalisé
4. Tester l'envoi d'emails avant la mise en ligne

