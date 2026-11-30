# TeamBoard – Konzept

## Ziel

TeamBoard ist ein minimales Kanban-Ticket-System. Teams können Aufgaben als Tickets erfassen, Zuständigkeiten festlegen und den Bearbeitungsstand auf einer gemeinsamen Übersicht verfolgen.

## Ticket

Jedes Ticket enthält:

- **Titel** – kurze Bezeichnung der Aufgabe - Änderung für Übung 3.2. auf Main - Änderung von Übung 3.2 auf neuem Branch
- **Beschreibung** – ergänzende Informationen zur Aufgabe
- **Zuständiger** – die Person, die für die Aufgabe verantwortlich ist; kann zunächst nicht festgelegt sein
- **Status** – aktuelle Spalte im Kanban-Board

## Status und Board

Das Board zeigt Tickets nach Status gruppiert. Für die erste Version gibt es fünf Status:

1. **Offen**
2. **In Arbeit**
3. **Blockiert** – die Bearbeitung kann wegen eines Hindernisses vorübergehend nicht fortgesetzt werden
4. **Zur Prüfung** – die Bearbeitung ist abgeschlossen und das Ticket wartet auf eine Prüfung
5. **Erledigt**

Jedes Ticket erscheint genau in einer Status-Spalte. Änderungen sind auf dem Board unmittelbar sichtbar.

## Aktionen

- **Ticket erstellen:** Titel und Beschreibung erfassen; das Ticket startet im Status „Offen“. Eine Zuständigkeit kann direkt angegeben oder später ergänzt werden.
- **Ticket zuweisen:** Für ein bestehendes Ticket einen Zuständigen auswählen oder die bisherige Zuweisung ändern.
- **Status ändern:** Ein Ticket in einen anderen Status verschieben. Die Änderung kann direkt am Ticket vorgenommen werden.

## Grundlegender Ablauf

1. Eine Aufgabe wird als Ticket erstellt.
2. Eine Person wird dem Ticket zugewiesen.
3. Während der Bearbeitung wird der Status aktualisiert.
4. Nach Abschluss wird das Ticket auf „Erledigt“ gesetzt.

## Umfang der ersten Version

TeamBoard konzentriert sich auf Ticket-Erfassung, Zuweisung und Statusübersicht. Kommentare, Fälligkeitstermine, Prioritäten, Benachrichtigungen und anpassbare Workflows sind nicht Teil dieses Minimalumfangs.