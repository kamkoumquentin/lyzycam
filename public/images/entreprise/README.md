# Images de l’entreprise

## Portrait du fondateur

Le portrait actuel est intégré au site :

```
public/images/entreprise/fondateur.jpeg
```

- **Fichier actuel** : `fondateur.jpeg`, 810 × 1080 px (ratio 3:4), 145 Ko.
- **Cadrage du site** : portrait vertical 4:5. Le visuel est affiché avec
  `object-cover` aligné en bas (`object-bottom`), ce qui préserve le sujet et
  ses pieds ; les portraits 4:5 ne subissent aucun recadrage.
- **Pour le remplacer** : déposez votre portrait sous le même nom
  (`fondateur.jpeg`), ou sous `fondateur.jpg` en mettant à jour `founder.image`
  dans `src/lib/site.ts`. Format conseillé : portrait vertical 4:5 (par exemple
  1200 × 1500 px), JPG ou PNG, moins de 400 Ko.
- **Style** : photo naturelle et lumineuse, cadrage buste ou plan rapproché,
  arrière-plan sobre. Évitez les captures d’écran ou images avec filigrane.
- **Bonnes pratiques** : n’utilisez que des données fictives ou anonymisées
  sur les éventuels documents visibles en arrière-plan.

Si le fichier est absent, un visuel de repli élégant (monogramme LYZYCAM sur
fond ardoise) s’affiche automatiquement, sans image cassée.

## Nom du fondateur

Le nom, le rôle et le portrait sont renseignés dans `src/lib/site.ts` :

```ts
export const founder = {
  name: "Kamkoum Quentin",
  role: "Ingénieur en informatique, option conception et développement des systèmes informatiques",
  image: "/images/entreprise/fondateur.jpeg",
  // …
};
```

Le groupe « Kamkoum Quentin / Ingénieur en informatique, option conception et
développement des systèmes informatiques / Fondateur, LYZYCAM Santé Numérique »
s’affiche sous la citation dans la section « À propos », et ces informations
sont reprises dans les mentions légales et le JSON-LD `Organization`.
