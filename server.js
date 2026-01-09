require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Configuration email pour Outlook avec SMTP directe
const transporter = nodemailer.createTransport({
    host: 'smtp-mail.outlook.com',
    port: 587,
    secure: false, // true pour 465, false pour les autres ports
    auth: {
        user: process.env.EMAIL_USER || 'topannonces@outlook.fr',
        pass: process.env.EMAIL_PASS || 'topannonces@09'
    },
    tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: false
    }
});

// Test de connexion au démarrage du serveur
transporter.verify(function(error, success) {
    if (error) {
        console.log('❌ Erreur de connexion email au démarrage:', error.message);
        console.log('💡 Vérifiez vos identifiants Outlook dans la configuration');
        console.log('💡 Si vous utilisez l\'authentification à 2 facteurs, créez un mot de passe d\'application');
    } else {
        console.log('✅ Serveur email Outlook prêt à envoyer des messages');
    }
});

// RIB et informations bancaires (à remplacer par vos vraies informations)
const BANK_DETAILS = {
    iban: 'FR7617238000010033969810459',
    bic: 'SCSYFRP2',
    titulaire: 'HEITZMANN PRESCILLIA',
    referencePrefix: 'BOIS-'
};

// Générer une référence de commande
function generateOrderReference() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${BANK_DETAILS.referencePrefix}${timestamp}-${random}`;
}

// Route pour traiter les commandes
app.post('/api/order', async (req, res) => {
    try {
        const orderData = req.body;
        const orderReference = generateOrderReference();
        
        // Créer le contenu de l'email
        const orderItemsHTML = orderData.items.map(item => 
            `<li>${item.name}: ${item.quantity} ${item.unit} × ${item.price.toFixed(2)} € = ${(item.price * item.quantity).toFixed(2)} €</li>`
        ).join('');
        
        const emailHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #5a8f3a 0%, #6fb847 100%); color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; background: #f5f5f5; }
                    .order-details { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                    .bank-details { background: #e8f5e9; padding: 20px; margin: 20px 0; border-left: 4px solid #5a8f3a; border-radius: 5px; }
                    .total { font-size: 1.5em; font-weight: bold; color: #5a8f3a; text-align: center; padding: 20px; background: #f0f7f1; border-radius: 5px; }
                    .reference { font-size: 1.3em; font-weight: bold; color: #5a8f3a; text-align: center; padding: 15px; background: #e8f5e9; border-radius: 5px; border: 2px solid #5a8f3a; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🔥 Confirmation de votre commande</h1>
                    </div>
                    <div class="content">
                        <p>Bonjour <strong>${orderData.nom}</strong>,</p>
                        <p>Merci pour votre commande ! Nous avons bien reçu votre demande.</p>
                        
                        <div class="order-details">
                            <h2>Détails de la commande</h2>
                            <p><strong>Référence:</strong> <span class="reference">${orderReference}</span></p>
                            <p><strong>Date de livraison souhaitée:</strong> ${new Date(orderData.dateLivraison).toLocaleDateString('fr-FR')}</p>
                            <p><strong>Adresse de livraison:</strong><br>
                            ${orderData.adresse}<br>
                            ${orderData.codePostal} ${orderData.ville}</p>
                            
                            <h3>Articles commandés:</h3>
                            <ul>
                                ${orderItemsHTML}
                            </ul>
                            
                            <div class="total">Total: ${orderData.total.toFixed(2)} €</div>
                        </div>
                        
                        <div class="bank-details">
                            <h2>💳 Informations de paiement</h2>
                            <p>Veuillez effectuer le virement bancaire avec les informations suivantes:</p>
                            <p><strong>Référence à indiquer:</strong> <span class="reference">${orderReference}</span></p>
                            <p><strong>Bénéficiaire:</strong> ${BANK_DETAILS.titulaire}</p>
                            <p><strong>IBAN:</strong> ${BANK_DETAILS.iban}</p>
                            <p><strong>BIC:</strong> ${BANK_DETAILS.bic}</p>
                            <p><strong>Montant:</strong> ${orderData.total.toFixed(2)} €</p>
                            <p style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #ddd;">
                                <strong>⚠️ IMPORTANT:</strong> N'oubliez pas d'indiquer la référence <strong>${orderReference}</strong> dans le libellé du virement pour que nous puissions traiter votre commande rapidement.
                            </p>
                        </div>
                        
                        <p style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 5px; border-left: 4px solid #ffc107;">
                            <strong>📋 Important :</strong> Une fois le paiement effectué avec la référence <strong>${orderReference}</strong>, nous vous confirmerons la date de livraison par email ou téléphone.
                        </p>
                        <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                        <p style="margin-top: 20px;">Cordialement,<br><strong>L'équipe Topchauffages</strong></p>
                    </div>
                </div>
            </body>
            </html>
        `;
        
        // Envoyer l'email (mais ne pas bloquer la commande si ça échoue)
        let emailSent = false;
        let emailError = null;
        
        try {
            const emailUser = process.env.EMAIL_USER || 'topannonces@outlook.fr';
            const mailOptions = {
                from: emailUser,
                to: orderData.email,
                subject: `Confirmation de commande - ${orderReference}`,
                html: emailHTML,
                // Copie pour vous (optionnel)
                cc: emailUser
            };
            
            await transporter.sendMail(mailOptions);
            console.log(`✅ Email envoyé avec succès à ${orderData.email}`);
            emailSent = true;
        } catch (emailErr) {
            // L'email a échoué mais on continue quand même
            emailError = emailErr;
            console.error('⚠️ Erreur lors de l\'envoi de l\'email:', emailErr.message);
            console.error('💡 La commande est quand même enregistrée. Vérifiez vos identifiants email dans le fichier .env');
            console.error('💡 Pour configurer l\'email, créez un fichier .env avec EMAIL_USER et EMAIL_PASS');
        }
        
        // Réponse JSON - toujours succès même si l'email a échoué
        res.json({
            success: true,
            message: emailSent 
                ? 'Commande enregistrée avec succès. Email envoyé.' 
                : 'Commande enregistrée avec succès. (Email non envoyé - vérifiez la configuration email)',
            reference: orderReference,
            emailSent: emailSent,
            emailError: emailError ? emailError.message : null
        });
        
    } catch (error) {
        console.error('❌ Erreur lors du traitement de la commande:', error);
        console.error('Code d\'erreur:', error.code);
        console.error('Message:', error.message);
        
        // Message d'erreur plus détaillé selon le type d'erreur
        let errorMessage = 'Erreur lors du traitement de la commande';
        let errorDetails = '';
        
        if (error.code === 'EAUTH') {
            errorMessage = 'Erreur d\'authentification email';
            errorDetails = 'Vérifiez vos identifiants Outlook (email et mot de passe). Si vous avez l\'authentification à 2 facteurs, créez un mot de passe d\'application.';
            console.error('💡 Problème d\'authentification - Vérifiez email/mot de passe');
        } else if (error.code === 'ECONNECTION' || error.code === 'ETIMEDOUT') {
            errorMessage = 'Erreur de connexion au serveur email';
            errorDetails = 'Vérifiez votre connexion internet ou les paramètres de pare-feu.';
            console.error('💡 Problème de connexion réseau');
        } else if (error.code === 'EENVELOPE') {
            errorMessage = 'Erreur d\'adresse email';
            errorDetails = 'L\'adresse email du destinataire est invalide.';
            console.error('💡 Adresse email invalide');
        } else {
            errorDetails = error.message;
        }
        
        res.status(500).json({
            success: false,
            error: errorMessage,
            details: errorDetails,
            code: error.code || 'UNKNOWN'
        });
    }
});

// Route pour servir la page principale
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📧 Configurez vos identifiants email dans les variables d'environnement EMAIL_USER et EMAIL_PASS`);
});

