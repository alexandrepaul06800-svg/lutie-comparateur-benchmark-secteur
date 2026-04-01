# Outil M — Comparateur benchmark secteur

## Nom public
**"Tes résultats Google Ads sont-ils bons par rapport à ton secteur ?"**
Slug suggéré : `/outils/benchmark-secteur`

## Résumé
Permet à un annonceur de situer ses performances Google Ads (CPA, ROAS, taux de conversion, CTR) par rapport aux benchmarks de son secteur — pour savoir objectivement s'il est dans la norme ou s'il a un vrai problème.

## Cible principale
Profil 1 — E-commerce en croissance
Profil 2 — Scale-up / PME B2B lead gen
Profil 3 — Retail omnicanal

## Douleur adressée
"Est-ce que mes résultats sont bons ?" Sans benchmark objectif, les annonceurs acceptent de mauvaises performances faute de savoir que d'autres font mieux — ou s'inquiètent inutilement de performances normales.

## Accroche
> "Dans ton secteur, le CPA moyen est de 38€. Le tien est à 67€. Voilà où tu en es."

## Comment ça marche

### Inputs
| Champ | Type | Requis |
|---|---|---|
| Secteur | liste déroulante | Oui |
| Réseau principal | liste : Search / Shopping / PMax | Oui |
| CPA actuel | € | Optionnel |
| ROAS actuel | nombre | Optionnel |
| Taux de conversion | % | Optionnel |
| CTR moyen | % | Optionnel |

> Au moins une métrique doit être renseignée pour afficher un résultat.

### Base de benchmarks intégrée
Source : WordStream Google Ads Industry Benchmarks 2024–2025. À mettre à jour annuellement.
Les valeurs sont en euros (conversion depuis USD au taux approximatif). Afficher la source dans l'interface.

#### Taux de conversion (Search)
| Secteur | Bas | Médiane | Haut |
|---|---|---|---|
| E-commerce (tous) | 1.2% | 2.8% | 6.0% |
| E-commerce mode | 0.9% | 1.8% | 4.0% |
| E-commerce beauté | 1.2% | 2.4% | 5.5% |
| SaaS / Logiciel | 2.5% | 4.5% | 9.0% |
| Services B2B | 1.5% | 3.2% | 7.0% |
| Formation / Education | 1.0% | 2.5% | 6.0% |
| Immobilier | 1.0% | 2.5% | 5.0% |
| Santé / Bien-être | 1.5% | 3.0% | 6.5% |
| Retail généraliste | 1.0% | 2.0% | 4.5% |
| Finance / Assurance | 3.0% | 5.5% | 10.0% |

#### CPA moyen (Search, en €)
| Secteur | Bas | Médiane | Haut |
|---|---|---|---|
| E-commerce (tous) | 18€ | 45€ | 120€ |
| SaaS / Logiciel | 30€ | 90€ | 250€ |
| Services B2B | 40€ | 120€ | 350€ |
| Formation | 20€ | 60€ | 180€ |
| Immobilier | 50€ | 150€ | 400€ |
| Finance / Assurance | 35€ | 100€ | 280€ |

#### CTR moyen (Search)
| Secteur | Médiane |
|---|---|
| Tous secteurs confondus | 3.2% |
| E-commerce | 2.7% |
| SaaS / Logiciel | 3.8% |
| Services B2B | 2.5% |

> Note : Les benchmarks ROAS varient trop selon la marge des entreprises pour être universels. Orienter l'utilisateur vers l'outil A (ROAS seuil) pour ce calcul.

### Calcul de positionnement
```
// Percentile approximatif basé sur la position entre bas/médiane/haut
si valeur < bas → "Sous la norme" (bottom 25%)
si bas ≤ valeur < médiane → "En dessous de la médiane" (25–50%)
si médiane ≤ valeur ≤ haut → "Dans la médiane ou au-dessus" (50–75%)
si valeur > haut → "Top performers" (top 25%)
```

### Outputs
Pour chaque métrique renseignée :
- Jauge visuelle positionnant la valeur de l'utilisateur dans la fourchette sectorielle
- Label : "Sous la norme / Dans la norme / Au-dessus de la médiane / Top performer"
- Écart chiffré : "Ton CPA est X% au-dessus de la médiane de ton secteur"
- Potentiel : "Si tu atteignais la médiane, ton CPA passerait de X€ à Y€, soit Z€ d'économies/mois"
- Source des benchmarks affichée (lien vers WordStream)

## UX & Copywriting

### Headline
> "Est-ce que tes résultats Google Ads sont bons ? Voilà la vraie réponse."

### Sous-titre
> "Sélectionne ton secteur. On affiche les benchmarks réels — et où tu te situes."

### Structure en 2 temps
**Temps 1 — Découverte (0 saisie)** : sélectionner secteur + réseau (2 clics) → les benchmarks du secteur s'affichent immédiatement. L'utilisateur voit les chiffres du marché AVANT d'entrer les siens. Crée la curiosité et l'envie de se comparer.

**Temps 2 — Comparaison** : "Compare tes chiffres" → champ CPA, puis ROAS, puis taux de conversion (un à la fois, progressif). Chaque entrée déclenche immédiatement la jauge de positionnement.

### Labels
- "Ton secteur" — liste déroulante avec sous-catégories
- "Réseau principal" — 3 cards : 🔍 Search / 🛒 Shopping / ⚡ Performance Max
- "Ton CPA actuel (€)" — placeholder : "Ex : 67" — optionnel
- "Ton ROAS actuel" — placeholder : "Ex : 3.2" — optionnel

### Aha moment
La jauge qui positionne le chiffre de l'utilisateur dans la fourchette sectorielle + la phrase : "Ton CPA est **76% au-dessus** de la médiane de ton secteur. Si tu atteignais la médiane, tu économiserais **~2 900€/mois.**"

### Règles UX
- Les benchmarks sectoriels sont visibles SANS entrer ses chiffres
- La comparaison personnelle est optionnelle mais très incitative une fois les benchmarks visibles
- Source des données affichée discrètement (crédibilité)
- CTA conditionnel : si au-dessus médiane → "On peut changer ça." / si en dessous → "Tu es dans le top de ton secteur. Voici comment aller encore plus loin."

## Edge cases
- Aucune métrique renseignée → message "Renseigne au moins une métrique pour te comparer"
- Réseau = PMax → avertissement "Les benchmarks PMax sont moins stables — les comparaisons Search sont plus fiables"
- Valeur très haute (ex : CPA = 5 000€) → vérification "Es-tu sûr de cette valeur ?"

## Angle différenciant
Objective la conversation sur la performance sans avoir accès au compte. Crée un sentiment d'urgence fondé sur des données réelles, pas sur une promesse commerciale.

## Stack technique
- Vite + React
- CSS pur (pas de Tailwind — suivre la charte graphique Lutie)
- Calcul en temps réel via useState / useEffect
- Pas de backend, pas de routing (single component app)

## Design & UI
Respecter la charte graphique Lutie (`CHARTE_GRAPHIQUE_LUTIE.md`) :
- Jauges : remplissage `#fcb800` pour la position de l'utilisateur, `#dee2e6` pour la fourchette
- Labels "Sous la norme" : fond `#f2f1ff`, couleur `#a19aff`
- Labels "Top performer" : fond `#fff8e5`, couleur `#fcb800`
- Source benchmarks : mention discrète en bas de page

## CTA
Texte : "Ton CPA est au-dessus de la médiane. On peut changer ça."
ou : "Tes performances sont dans la norme. Voilà comment passer dans le top 25%."
Destination : page de prise de contact / calendly Lutie

## Statut
- [ ] Maquette
- [ ] Développement
- [ ] Mise en ligne
