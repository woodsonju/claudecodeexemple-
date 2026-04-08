# Notes App

## Description
Application de prise de notes. Projet de démonstration pour apprendre Claude Code.

## Stack technique
- React 19 + TypeScript
- Vite pour le build
- Tailwind CSS pour le style
- localStorage pour la persistance des données
- Vitest + Testing Library pour les tests

## Méthodologie
- TDD (Test Driven Development) : écrire les tests AVANT l'implémentation
- Cycle : Red (test échoue) → Green (implémentation minimale) → Refactor

## Conventions de code
- Composants fonctionnels uniquement
- Nommage des fichiers : PascalCase pour les composants, camelCase pour le reste
- Types dans src/types/
- Hooks personnalisés dans src/hooks/
- Logique métier dans src/services/
- Tests dans __tests__/ à côté des fichiers testés
- Pas de any en TypeScript, typage strict
- Utiliser les early returns pour la lisibilité

## Commandes
- npm run dev : lancer le serveur de développement (port 5173)
- npm run build : build de production
- npm run lint : vérification ESLint
- npm run test : lancer les tests Vitest
- npm run test:watch : lancer les tests en mode watch

## Structure actuelle
src/
├── components/
│   ├── __tests__/
│   │   ├── NoteForm.test.tsx
│   │   ├── NoteItem.test.tsx
│   │   └── NoteList.test.tsx
│   ├── NoteForm.tsx
│   ├── NoteItem.tsx
│   └── NoteList.tsx
├── hooks/
│   ├── __tests__/
│   │   └── useNotes.test.tsx
│   └── useNotes.ts
├── services/
│   ├── __tests__/
│   │   └── noteStorage.test.ts
│   └── noteStorage.ts
├── types/
│   └── note.ts
├── App.tsx        # Composant racine
├── main.tsx       # Point d'entrée
├── setupTests.ts  # Configuration Vitest
└── index.css      # Styles Tailwind

## Fonctionnalités implémentées

### Système de notes complet

**Types** (`src/types/note.ts`)
- `Note` : id, title, content, createdAt
- `NewNote` : Omit<Note, 'id' | 'createdAt'>

**Service** (`src/services/noteStorage.ts`)
- `getNotes()` : lecture depuis localStorage
- `saveNote(note)` : ajout avec génération d'id et date
- `deleteNote(id)` : suppression par id
- `getNoteById(id)` : recherche par id

**Hook** (`src/hooks/useNotes.ts`)
- `useNotes()` : état React synchronisé avec localStorage
- Expose `notes`, `addNote`, `deleteNote`

**Composants**
- `NoteForm` : formulaire titre + contenu, validation (titre requis), reset après soumission
- `NoteItem` : affichage d'une note avec date localisée (fr-FR) et bouton supprimer
- `NoteList` : liste triée par date décroissante, message si vide
- `App` : intègre le tout avec layout centré (`max-w-2xl`)

### Couverture de tests
37 tests au total, tous passants :
- `noteStorage.test.ts` : 9 tests (getNotes, saveNote, deleteNote, getNoteById)
- `useNotes.test.tsx` : 9 tests (initialisation, addNote, deleteNote)
- `NoteForm.test.tsx` : 6 tests (rendu, soumission, validation, reset)
- `NoteItem.test.tsx` : 5 tests (rendu, date formatée, suppression)
- `NoteList.test.tsx` : 5 tests (état vide, rendu, tri, propagation onDelete)

Dépendance de test ajoutée : `@testing-library/user-event`