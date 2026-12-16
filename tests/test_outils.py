import unittest

from outils import (
    charger_cours,
    formater_duree,
    formater_prix,
    trouver_cours,
    total_heures,
)


class TestCatalogue(unittest.TestCase):
    def setUp(self):
        self.cours = charger_cours()

    def test_catalogue_contient_six_cours(self):
        self.assertEqual(len(self.cours), 6)

    def test_tous_les_cours_ont_les_champs_attendus(self):
        attendus = {"id", "titre", "categorie", "niveau", "duree", "prix", "formateur", "modules"}
        for cours in self.cours:
            self.assertTrue(attendus.issubset(cours.keys()), cours["id"])

    def test_les_identifiants_sont_uniques(self):
        identifiants = [cours["id"] for cours in self.cours]
        self.assertEqual(len(identifiants), len(set(identifiants)))

    def test_prix_gratuit_affiche_gratuit(self):
        self.assertEqual(formater_prix(0), "Gratuit")

    def test_prix_payant_utilise_une_espace_insecable(self):
        self.assertEqual(formater_prix(120), "120\u00A0DT")

    def test_duree_est_formatee_en_heures(self):
        self.assertEqual(formater_duree(24), "24 h")

    def test_trouver_cours_par_identifiant(self):
        cours = trouver_cours(self.cours, "python-data")
        self.assertIsNotNone(cours)
        self.assertEqual(cours["titre"], "Python pour la data")

    def test_identifiant_inconnu_retourne_none(self):
        self.assertIsNone(trouver_cours(self.cours, "inexistant"))

    def test_total_heures_du_cours_de_developpement(self):
        cours = trouver_cours(self.cours, "dev-web")
        self.assertEqual(total_heures(cours), 24)


if __name__ == "__main__":
    unittest.main()
