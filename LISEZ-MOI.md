# Portfolio de Thaïs Valade

Ouvrez `index.html` dans un navigateur. Pour publier le site, copiez le dossier complet sur un hébergement de sites statiques.

## Personnalisation

Modifiez les informations dans `content.js`. Les champs `email`, `linkedin` et `photo` sont facultatifs. Pour LinkedIn, utilisez une URL complète commençant par https://www.linkedin.com/. Pour la photo, placez l’image dans le dossier et indiquez son nom dans `photo`.

Les couleurs et la mise en page se trouvent dans `style.css`. Le site fonctionne sans dépendance externe.

## CV PDF et impression

Le bouton de téléchargement fournit `CV-Thais-Valade.pdf`. Après modification du contenu, régénérez ce fichier avec Node.js en exécutant `node build-pdf.js` depuis ce dossier. Le nom du fichier reste identique pour conserver le lien.

Le bouton « Imprimer le CV » ouvre aussi la version imprimable du contenu actuel dans le navigateur.
