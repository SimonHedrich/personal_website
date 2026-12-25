---
title: Generatives Outpainting für Posenschätzung auf Teilansichten
summary: Stable Diffusion erweitert angeschnittene Personenbilder vor der Posenschätzung und halbiert so die falsch gesetzten Keypoints am Bildrand.
orgs: [hka]
type: Projektarbeit
period: Sommersemester 2025
end: 2025-08
tags: [Stable Diffusion, HRNet, Posenschätzung]
links:
  - { label: Paper (PDF), url: "https://www.h-ka.de/fileadmin/Hochschule_Karlsruhe_HKA/Bilder_WE-ISRG/Publications/Generative_Outpainting_for_Robust_Human_Pose_Estimation_from_Partial_Views.pdf" }
  - { label: Projektseite der HKA, url: "https://www.h-ka.de/isrg/student-issues/outpainting" }
---
Die Intelligent Systems Research Group der HKA betreibt einen 3D-Körperscanner mit 16 Kameras, von denen jede nur einen Teil der Person sieht: Den oberen fehlen die Beine, den unteren der Kopf. Posenschätzer, die auf Ganzkörperfotos trainiert sind, kommen damit schlecht zurecht. Sie setzen Schultern, Knie oder Knöchel ins Bild, auch wenn diese Körperteile außerhalb liegen.

In dieser Projektarbeit im Master, betreut von Prof. Dr.-Ing. Astrid Laubenheimer und Matthias Möller, habe ich eine Pipeline gebaut, die den fehlenden Kontext zuerst ergänzt. Jedes Bild wird auf 512 × 512 Pixel skaliert und auf der Seite aufgefüllt, an der die Kamera den Körper abschneidet. Das Inpainting-Modell von Stable Diffusion füllt diesen Rand mit einer plausiblen Fortsetzung von Körper und Hintergrund, danach schätzt HRNet die 17 COCO-Keypoints. Für die Auswertung zählen nur Keypoints im ursprünglichen Bildbereich.

Auf 912 annotierten Bildern aus 57 Scans blieb die Präzision bei den sichtbaren Keypoints fast gleich (mAP 0,908 ohne, 0,897 mit Outpainting). Der Anteil falsch positiver Keypoints, vor allem nahe am Bildrand, sank von fast einem Drittel auf 14,5 %, also etwa auf die Hälfte. Die Ergebnisse haben wir gemeinsam als Paper auf der COICI 2025 veröffentlicht.
