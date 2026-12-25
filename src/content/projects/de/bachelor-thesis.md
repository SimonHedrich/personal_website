---
title: Synthetische Trainingsdaten für die Erkennung kleiner Objekte
summary: Diffusions-Inpainting ergänzt echte Bilder um Autos in verschiedenen Größen, damit ein Detektor kleine Objekte finden lernt.
orgs: [hka, inovex]
type: Bachelorarbeit
period: 09/2024 – 01/2025
end: 2025-01
tags: [PyTorch, Faster R-CNN, Stable Diffusion, Segment Anything, Hugging Face Diffusers, MLflow]
links:
  - { label: Arbeit auf Zenodo, url: "https://doi.org/10.5281/zenodo.22882790" }
  - { label: Artikel im inovex-Blog, url: "https://www.inovex.de/de/blog/enhancing-object-detection-with-synthetic-data/" }
---
Objektdetektoren erkennen kleine Objekte oft schlecht, weil die Objekte in gängigen Trainingsdatensätzen meist groß und gut sichtbar sind. Am Beispiel kleiner Autos habe ich untersucht, ob sich das mit synthetischen Trainingsbildern ausgleichen lässt. Eine Pipeline segmentiert Fahrzeuge mit Segment Anything (SAM) und setzt sie per Stable-Diffusion-2-Inpainting in echte KITTI-Bilder ein, in verschiedenen Größen, Positionen und Kontexten. Verglichen habe ich bounding-box- und segmentierungsbasierte, generative und rauschbasierte Varianten und den Anteil synthetischer Bilder variiert; trainiert wurde ein Faster R-CNN mit fünf Läufen je Setup, bewertet mit COCO-Metriken und den Small-Object-Metriken NWD und DotD. Mit segmentierungsbasierter Augmentierung verbesserten sich Average Precision und Recall für kleine Objekte in einzelnen Setups um mehr als 100 % gegenüber der Baseline; am besten schnitten Anteile von 75 bis 100 % synthetischer Bilder ab.
