# GamePilot AI

Prototype multiplateforme : interface web responsive installable comme PWA sur téléphone lorsqu'elle est publiée en HTTPS.

## Prérequis PC
- Python 3.9 ou plus récent
- Windows, macOS ou Linux

## Installation en mode développement
Dans le dossier du projet :

```bash
python -m pip install .
gamepilot-ai install
```

Sous Windows, si `gamepilot-ai` n'est pas reconnu juste après l'installation, ferme puis rouvre le terminal. Tu peux aussi utiliser :
```powershell
py -m pip install .
```

## Préparer le paquet à partager
```bash
gamepilot-ai give user
```
Le ZIP sera créé dans `dist/GamePilot-AI-Share.zip`.

## Téléphone
Publie le contenu du dossier `web` sur un hébergement HTTPS (par exemple GitHub Pages). Ouvre ensuite l'adresse sur le téléphone et utilise « Ajouter à l'écran d'accueil » / « Installer l'application » dans le navigateur.

## Limites importantes
Cette version est une maquette : les boutons de plateformes ne connectent pas réellement les comptes, le chat n'utilise pas encore de modèle IA et l'application ne pilote pas les jeux. Les connexions futures devront passer par les mécanismes officiels des plateformes. Ne partage jamais ton mot de passe de jeu avec l'application.
