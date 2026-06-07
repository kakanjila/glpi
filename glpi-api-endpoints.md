# GLPI REST API — Liste des endpoints

**Base URL locale :** `http://localhost/glpi_copie/apirest.php`  
**App-Token :** `aDwUX71hpFvhXyTvmd19R1Y2mL6AX4JSTUE57gKT`  
**User-Token :** `HOHYKSzpL6YfqdRGyQ2UQp9FC2qOd8ZlbekePf6Z`  
**Session-Token :** `NDBucDd3dlE3L09nMXNETjZ5QTZEMk5ONG5pWXgyNUd4OEpOTDJTcGVIb1lUOTdWRllhdkY3UGJ6MFFvWUg0enphcDdaSzdDT3NCNndCT2IwQTZXalNpTQ==`

> Tous les endpoints (sauf `initSession` et `lostPassword`) requièrent le header `Session-Token` obtenu via `initSession`.

---

## Authentification

| # | Nom | Méthode | Endpoint | Auth requise |
|---|-----|---------|----------|-------------|
| 1 | Init Session | `GET` | `/initSession` | `Authorization: user_token ...` |
| 2 | Kill Session | `GET` | `/killSession` | `Session-Token` |
| 3 | Lost Password (demande) | `PUT` | `/lostPassword` | Aucune |
| 4 | Lost Password (reset) | `PUT` | `/lostPassword` | Aucune |

---

## Session & Profil

| # | Nom | Méthode | Endpoint | Description |
|---|-----|---------|----------|-------------|
| 5 | Get My Profiles | `GET` | `/getMyProfiles` | Profils associés à l'utilisateur connecté |
| 6 | Get Active Profile | `GET` | `/getActiveProfile` | Profil actif courant |
| 7 | Change Active Profile | `POST` | `/changeActiveProfile` | Changer de profil actif |
| 8 | Get My Entities | `GET` | `/getMyEntities` | Entités associées à l'utilisateur |
| 9 | Get Active Entities | `GET` | `/getActiveEntities` | Entité active courante |
| 10 | Change Active Entities | `POST` | `/changeActiveEntities` | Changer d'entité active |
| 11 | Get Full Session | `GET` | `/getFullSession` | Données complètes de la session |
| 12 | Get GLPI Config | `GET` | `/getGlpiConfig` | Configuration générale de GLPI |

---

## CRUD sur les objets

| # | Nom | Méthode | Endpoint | Description |
|---|-----|---------|----------|-------------|
| 13 | Get an item | `GET` | `/:itemtype/:id` | Récupère un objet par son type et son ID |
| 14 | Get all items | `GET` | `/:itemtype` | Liste tous les objets d'un type donné |
| 15 | Get sub items | `GET` | `/:itemtype/:id/:sub_itemtype` | Récupère les sous-objets liés |
| 16 | Get multiple items | `GET` | `/getMultipleItems` | Récupère plusieurs objets de types différents |
| 17 | Add item(s) | `POST` | `/:itemtype` | Crée un ou plusieurs objets |
| 18 | Update item(s) | `PUT` / `PATCH` | `/:itemtype/:id` | Met à jour un ou plusieurs objets |
| 19 | Delete item(s) | `DELETE` | `/:itemtype/:id` | Supprime un ou plusieurs objets |

---

## Recherche

| # | Nom | Méthode | Endpoint | Description |
|---|-----|---------|----------|-------------|
| 20 | List searchOptions | `GET` | `/listSearchOptions/:itemtype` | Liste les colonnes disponibles pour la recherche |
| 21 | Search items | `GET` | `/search/:itemtype` | Recherche avancée avec critères |

---

## Actions massives

| # | Nom | Méthode | Endpoint | Description |
|---|-----|---------|----------|-------------|
| 22 | Get massive actions (type) | `GET` | `/getMassiveActions/:itemtype` | Actions disponibles pour un type |
| 23 | Get massive actions (item) | `GET` | `/getMassiveActions/:itemtype/:id` | Actions disponibles pour un item précis |
| 24 | Get massive action parameters | `GET` | `/getMassiveActionParameters/:itemtype` | Paramètres d'une action massive |
| 25 | Apply massive action | `POST` | `/applyMassiveAction/:itemtype` | Applique une action sur plusieurs objets |

---

## Cas spéciaux

| # | Nom | Méthode | Endpoint | Description |
|---|-----|---------|----------|-------------|
| 26 | Download Document | `GET` | `/Document/:id` | Télécharge un fichier document |
| 27 | Get User Picture | `GET` | `/User/:id/Picture` | Récupère la photo de profil d'un utilisateur |

---

## Exemples curl (PowerShell)

### Init Session
```powershell
curl -X GET `
  -H "Content-Type: application/json" `
  -H "Authorization: user_token HOHYKSzpL6YfqdRGyQ2UQp9FC2qOd8ZlbekePf6Z" `
  -H "App-Token: aDwUX71hpFvhXyTvmd19R1Y2mL6AX4JSTUE57gKT" `
  "http://localhost/glpi_copie/apirest.php/initSession"
```

### Get all Computers
```powershell
curl -X GET `
  -H "Content-Type: application/json" `
  -H "Session-Token: NDBucDd3dlE3L09nMXNETjZ5QTZEMk5ONG5pWXgyNUd4OEpOTDJTcGVIb1lUOTdWRllhdkY3UGJ6MFFvWUg0enphcDdaSzdDT3NCNndCT2IwQTZXalNpTQ==" `
  -H "App-Token: aDwUX71hpFvhXyTvmd19R1Y2mL6AX4JSTUE57gKT" `
  "http://localhost/glpi_copie/apirest.php/Computer"
```

### Créer un Ticket
```powershell
curl -X POST `
  -H "Content-Type: application/json" `
  -H "Session-Token: NDBucDd3dlE3L09nMXNETjZ5QTZEMk5ONG5pWXgyNUd4OEpOTDJTcGVIb1lUOTdWRllhdkY3UGJ6MFFvWUg0enphcDdaSzdDT3NCNndCT2IwQTZXalNpTQ==" `
  -H "App-Token: aDwUX71hpFvhXyTvmd19R1Y2mL6AX4JSTUE57gKT" `
  -d '{"input": {"name": "Mon ticket", "content": "Description du probleme", "type": 1}}' `
  "http://localhost/glpi_copie/apirest.php/Ticket"
```

### Rechercher des Tickets ouverts
```powershell
curl -X GET `
  -H "Content-Type: application/json" `
  -H "Session-Token: NDBucDd3dlE3L09nMXNETjZ5QTZEMk5ONG5pWXgyNUd4OEpOTDJTcGVIb1lUOTdWRllhdkY3UGJ6MFFvWUg0enphcDdaSzdDT3NCNndCT2IwQTZXalNpTQ==" `
  -H "App-Token: aDwUX71hpFvhXyTvmd19R1Y2mL6AX4JSTUE57gKT" `
  "http://localhost/glpi_copie/apirest.php/search/Ticket?criteria[0][field]=12&criteria[0][searchtype]=equals&criteria[0][value]=1"
```

### Kill Session
```powershell
curl -X GET `
  -H "Content-Type: application/json" `
  -H "Session-Token: NDBucDd3dlE3L09nMXNETjZ5QTZEMk5ONG5pWXgyNUd4OEpOTDJTcGVIb1lUOTdWRllhdkY3UGJ6MFFvWUg0enphcDdaSzdDT3NCNndCT2IwQTZXalNpTQ==" `
  -H "App-Token: aDwUX71hpFvhXyTvmd19R1Y2mL6AX4JSTUE57gKT" `
  "http://localhost/glpi_copie/apirest.php/killSession"
```

---

## Principaux `itemtype` disponibles

| itemtype | Objet GLPI |
|----------|------------|
| `Computer` | Ordinateurs |
| `Monitor` | Écrans |
| `Software` | Logiciels |
| `NetworkEquipment` | Équipements réseau |
| `Printer` | Imprimantes |
| `Ticket` | Tickets ITIL |
| `Problem` | Problèmes ITIL |
| `Change` | Changements ITIL |
| `User` | Utilisateurs |
| `Group` | Groupes |
| `Entity` | Entités |
| `Document` | Documents |
| `Location` | Localisations |

> Documentation complète : [apirest.md](apirest.md)
