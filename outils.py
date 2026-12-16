"""Logique métier de référence de la plateforme Savoir.

Ce module rassemble les règles vérifiables par des tests unitaires. Le site
statique applique les mêmes règles en JavaScript ; ce module sert de référence
et pourrait être réutilisé tel quel par un futur serveur.
"""

from __future__ import annotations

import json
import unicodedata
from pathlib import Path

RACINE = Path(__file__).resolve().parent
CHEMIN_COURS = RACINE / "data" / "cours.json"


def charger_cours(chemin: Path = CHEMIN_COURS) -> list[dict]:
    """Charge le catalogue depuis le fichier JSON."""
    with open(chemin, encoding="utf-8") as fichier:
        return json.load(fichier)


def normaliser(texte: str) -> str:
    """Minuscules, sans accents ni espaces superflus, pour comparer les textes."""
    decomposition = unicodedata.normalize("NFD", texte or "")
    sans_accents = "".join(
        caractere for caractere in decomposition if unicodedata.category(caractere) != "Mn"
    )
    return sans_accents.lower().strip()


def formater_prix(prix: int) -> str:
    """Affiche « Gratuit » pour zéro, sinon le montant avec une espace insécable."""
    return "Gratuit" if prix == 0 else f"{prix}\u00A0DT"


def formater_duree(heures: int) -> str:
    return f"{heures} h"


def trouver_cours(cours: list[dict], identifiant: str) -> dict | None:
    """Retourne le cours dont l'identifiant correspond, ou None."""
    return next((c for c in cours if c["id"] == identifiant), None)


def total_heures(cours: dict) -> int:
    """Somme des durées des modules d'un cours."""
    return sum(module["duree"] for module in cours["modules"])
