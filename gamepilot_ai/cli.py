import argparse
import shutil
import sys
from pathlib import Path
from datetime import datetime

PROJECT_ROOT = Path(__file__).resolve().parent.parent
WEB_DIR = PROJECT_ROOT / "web"
DIST_DIR = PROJECT_ROOT / "dist"


def install():
    if not WEB_DIR.exists():
        print("Erreur : dossier web introuvable.")
        return 1

    destination = Path.home() / "GamePilot-AI"
    destination.mkdir(parents=True, exist_ok=True)

    target = destination / "web"
    if target.exists():
        shutil.rmtree(target)

    shutil.copytree(WEB_DIR, target)

    print(f"GamePilot AI installé dans : {destination}")
    print("Ouvre web/index.html pour lancer l'application.")
    return 0


def give_user():
    if not WEB_DIR.exists():
        print("Erreur : dossier web introuvable.")
        return 1

    DIST_DIR.mkdir(exist_ok=True)
    destination = DIST_DIR / "GamePilot-AI-Share"

    if destination.exists():
        shutil.rmtree(destination)

    shutil.copytree(WEB_DIR, destination / "web")

    readme = destination / "INSTALLATION.txt"
    readme.write_text(
        "GamePilot AI\n"
        "Pour lancer : ouvrez web/index.html dans un navigateur.\n"
        "Pour installer sur téléphone : publiez le dossier web en HTTPS "
        "et utilisez Ajouter à l'écran d'accueil.\n",
        encoding="utf-8"
    )

    print(f"Version partageable créée : {destination}")
    print("Tu peux maintenant partager ce dossier.")
    return 0


def main():
    parser = argparse.ArgumentParser(prog="gamepilot-ai")
    subparsers = parser.add_subparsers(dest="command", required=True)

    subparsers.add_parser("install")

    give_parser = subparsers.add_parser("give")
    give_parser.add_argument("target", choices=["user"])

    args = parser.parse_args()

    if args.command == "install":
        return install()

    if args.command == "give" and args.target == "user":
        return give_user()

    return 1


if __name__ == "__main__":
    sys.exit(main())
